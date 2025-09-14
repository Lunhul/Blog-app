import { Injectable } from "@nestjs/common";

// TODO: Retrieve tenantId from db instead of using hostnameMap
const hostnameMap: Record<string, string> = {};

@Injectable()
export class TenantService {
  // eslint-disable-next-line @typescript-eslint/require-await
  async findOrCreate(host: string): Promise<string> {
    if (!hostnameMap[host]) {
      // FIXME: tenant should be registered secure way, not upon meeting unknown hostname
      hostnameMap[host] = crypto.randomUUID();
    }

    return hostnameMap[host];
  }
}
