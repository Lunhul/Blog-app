import { createHash } from "node:crypto"; // FIXME: use bcrypt instead
import {
  Injectable,
  // NotFoundException,
  BadRequestException,
} from "@nestjs/common";

export interface User {
  username: string;
  password: string;
  apiKey: string;
}

// TODO: Retrieve user from db instead of user array
const users: User[] = [];

@Injectable()
export class UserService {
  // eslint-disable-next-line @typescript-eslint/require-await
  async find(username: string, apiKey: string): Promise<User> {
    const user = users.find(
      (usr) => usr.apiKey === apiKey && usr.username === username
    );
    if (!user) {
      //throw new NotFoundException();
      console.warn("[404]: User not found");

      // TODO: Add EP for registration, remove this and throw commented exception
      const hash = createHash("sha512");

      const usr = {
        username,
        password: hash.update("password").digest("hex"),
        apiKey,
      };

      users.push(usr);
      return usr;
    }
    return user;
  }

  async create(
    username: string,
    password: string,
    apiKey: string
  ): Promise<User> {
    const user = await this.find(username, apiKey);

    if (user) {
      throw new BadRequestException("Username is already in use.");
    }

    const hash = createHash("sha512");

    const usr = {
      username,
      password: hash.update(password).digest("hex"),
      apiKey,
    };

    users.push(usr);

    return usr;
  }
}
