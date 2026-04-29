import { AggregateRoot } from "../../Shared/domain/AggregateRoot";
import { IdentifyEntityAdapter } from "../../Shared/adapters/IdentifyEntity.adapter";
import { ClientsType } from "./types/Clients.type";
import {
  FeeSwap,
  ISystemConfigurationRepository,
  SystemConfigurationRepository,
} from "../../SystemConfiguration";
import * as process from "node:process";

export class Client extends AggregateRoot {
  private clientId: string;
  private accountId?: string;
  private secretKey: string;
  private name: string;
  private id?: string;
  private registerNumber: string;
  private active: boolean;
  private createdAt: Date;
  private serverWebHook: string;
  private publicKey: string;
  private feeSwap: FeeSwap;

  static async newClient(client: ClientsType): Promise<Client> {
    const systemConfig: ISystemConfigurationRepository =
      SystemConfigurationRepository.instance();
    const c = new Client();
    c.accountId = client.accountId;
    c.clientId = IdentifyEntityAdapter.get();
    c.secretKey = IdentifyEntityAdapter.get();
    c.name = client.name;
    c.registerNumber = client.registerNumber;
    c.active = true;
    c.createdAt = new Date();
    c.feeSwap = await systemConfig.getDefaultFeeSwap();
    c.serverWebHook = client.serverWebHook;
    return c;
  }

  static fromPrimitives(id: string, data: any): Client {
    const c = new Client();
    c.id = id;
    c.accountId = data.accountId;
    c.clientId = data.clientId;
    c.secretKey = data.secretKey;
    c.name = data.name;
    c.registerNumber = data.registerNumber;
    c.active = data.active;
    c.createdAt = data.createdAt;
    c.feeSwap = FeeSwap.fromPrimitives(data.feeSwap);
    c.serverWebHook = data.serverWebHook;
    c.publicKey = process.env.TOKEN_PUBLIC_VOLDEMORT;
    return c;
  }

  getClientId(): string {
    return this.clientId;
  }

  getId(): string {
    return this.id;
  }

  isActive(): boolean {
    return this.active;
  }

  getServerWebHook(): string {
    return this.serverWebHook;
  }

  getFeeSwap(): FeeSwap {
    return this.feeSwap;
  }

  getAccountId() {
    return this.accountId;
  }

  setInactivate() {
    this.active = false;
  }

  getName() {
    return this.name;
  }

  setPublicKey(publicKey: string): Client {
    this.publicKey = publicKey;
    return this;
  }

  toPrimitives(): any {
    return {
      accountId: this.accountId,
      clientId: this.clientId,
      secretKey: this.secretKey,
      name: this.name,
      registerNumber: this.registerNumber,
      active: this.active,
      createdAt: this.createdAt,
      feeSwap: this.feeSwap.toPrimitives(),
      serverWebHook: this.serverWebHook,
      publicKey: this.publicKey,
    };
  }
}
