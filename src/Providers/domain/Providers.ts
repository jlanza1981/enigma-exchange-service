import { AggregateRoot } from "../../Shared/domain/AggregateRoot";
import { IdentifyEntityAdapter } from "../../Shared/adapters/IdentifyEntity.adapter";
import { ProviderTypes } from "./types/ProviderTypes.enum";

export class Providers extends AggregateRoot {
  private id?: string;
  private providerId: string;
  private type: ProviderTypes;
  private name: string;
  private active: boolean;
  private createdAt: Date;

  static newProvider(providerName: string, type: ProviderTypes): Providers {
    const p = new Providers();
    p.providerId = IdentifyEntityAdapter.get();
    p.name = providerName;
    p.type = type;
    p.active = true;
    p.createdAt = new Date();
    return p;
  }

  static fromPrimitives(id: string, data: any): Providers {
    const p = new Providers();
    p.id = id;
    p.providerId = data.providerId;
    p.name = data.name;
    p.type = data.type;
    p.active = data.active;
    p.createdAt = data.createdAt;
    return p;
  }

  getId(): string {
    return this.id;
  }

  toPrimitives(): any {
    return {
      providerId: this.providerId,
      name: this.name,
      type: this.type,
      active: this.active,
      createdAt: this.createdAt,
    };
  }
}
