import { createHash } from "node:crypto";
import {
  Controller,
  Post,
  Req,
  Body,
  UnauthorizedException,
  BadRequestException,
  HttpCode,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { TenantService } from "src/services/tenant.service";
import { UserService } from "src/services/user.service";
import { type Request } from "express";

interface AuthenticationReqBody {
  username: string;
  password: string;
}

@Controller()
export class AuthenticationController {
  constructor(
    private readonly tenantService: TenantService,
    private readonly userService: UserService,
    private readonly jwtService: JwtService
  ) {}

  @Post("login")
  @HttpCode(201)
  async login(
    @Req() request: Request,
    @Body() body: AuthenticationReqBody
  ): Promise<object> {
    const host = request.headers["host"];
    if (!host) {
      throw new BadRequestException("Missing host header");
    }

    const apiKey = await this.tenantService.findOrCreate(host);

    const user = await this.userService.find(body.username, apiKey);

    const hash = createHash("sha512");

    if (hash.update(body.password).digest("hex") !== user.password) {
      throw new UnauthorizedException();
    }

    const payload = { sub: user.username, apiKey };
    const jwt = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_KEY,
    });

    return {
      access_token: jwt,
      token_type: "bearer",
      expires_in: 3600,
    };
  }
}
