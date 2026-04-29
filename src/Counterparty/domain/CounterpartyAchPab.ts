import { InstructionsAchPabType } from "../../Account/domain/types/InstructionsAchPab.type";
import { CounterpartyAchPabDTOType } from "./types/CounterpartyAchPabDTO.type";
import { Counterparty } from "./Counterparty.abstract";

export class CounterpartyAchPab extends Counterparty {
  private achInstructions: InstructionsAchPabType;

  static newCounterparty(
    data: CounterpartyAchPabDTOType,
    isInternal: boolean = false,
  ): CounterpartyAchPab {
    const c: CounterpartyAchPab = new CounterpartyAchPab();
    c.isInternal = isInternal;
    c.accountId = data.accountId;
    c.counterpartyType = data.counterpartyType;
    c.counterpartyId = data.counterpartyId;
    c.assetId = data.assetId;
    c.createdAt = new Date();
    c.status = data.status;
    c.achInstructions = data.achInstructions;

    return c;
  }

  static fromPrimitives(id: string, data: any): CounterpartyAchPab {
    const c: CounterpartyAchPab = new CounterpartyAchPab();
    c.id = id;
    c.isInternal = data.isInternal;
    c.accountId = data.accountId;
    c.counterpartyType = data.counterpartyType;
    c.counterpartyId = data.counterpartyId;
    c.counterpartyType = data.counterpartyType;
    c.assetId = data.assetId;
    c.createdAt = new Date();
    c.status = data.status;
    c.achInstructions = data.achInstructions;

    return c;
  }

  getName(): string {
    return "";
  }

  getId(): string | undefined {
    return this.id;
  }

  toPrimitives(): any {
    return {
      id: this.id,
      assetId: this.assetId,
      counterpartyId: this.counterpartyId,
      counterpartyType: this.counterpartyType,
      accountId: this.accountId,
      achInstructions: this.achInstructions,
      isInternal: this.isInternal === true ? "S" : "N",
      createdAt: this.createdAt,
      status: this.status,
    };
  }
}
