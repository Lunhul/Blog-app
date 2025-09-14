import { resolve } from "node:path";
import { ServeStaticModule } from "@nestjs/serve-static";
import { JwtModule } from "@nestjs/jwt";
import { AuthenticationController } from "src/controllers/auth.controller";
import { Module } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { TenantService } from "src/services/tenant.service";
import { UserService } from "src/services/user.service";
import { BlogService } from "src/services/blog.service";
import { BlogController } from "src/controllers/blog.controller";

@Module({
  imports: [
    ServeStaticModule.forRoot({ rootPath: resolve("dist"), exclude: ["/*"] }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_KEY,
      signOptions: {
        expiresIn: "1h",
      },
    }),
  ],
  controllers: [AuthenticationController, BlogController],
  providers: [JwtService, TenantService, UserService, BlogService],
})
export class AppModule {}
