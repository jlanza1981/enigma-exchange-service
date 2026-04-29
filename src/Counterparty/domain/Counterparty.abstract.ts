import { RelationshipConsumer } from "./enums/RelationshipConsumer.enum";
import { CounterpartyStatus } from "./enums/CounterpartyStatus.enum";
import { CounterpartyProfileType } from "./enums/CounterpartyProfileType.enum";
import { AggregateRoot } from "../../Shared/domain/AggregateRoot";
import { RemoveAccents } from "../../Shared/helpers/RemoveAccents";
import { Address } from "src/Shared/domain/types/AddressContactData.type";

export abstract class Counterparty extends AggregateRoot {
  protected id?: string;
  protected counterpartyId: string;
  protected counterpartyType: string;
  protected accountId: string;
  protected ownerName: string;
  protected ownerCountry: string;
  protected assetId: string;
  protected relationshipConsumer: RelationshipConsumer;
  protected createdAt: Date;
  protected isInternal: boolean;
  protected profileType: CounterpartyProfileType;
  protected status: CounterpartyStatus;

  getId(): string | undefined {
    return this.id;
  }

  getAssetId() {
    return this.assetId;
  }

  getCounterpartyType(): string {
    return this.counterpartyType;
  }

  getCounterpartyId(): string {
    return this.counterpartyId;
  }

  getAccountId() {
    return this.accountId;
  }

  getIsInternal(): boolean {
    return this.isInternal;
  }

  getRelationConsumer(): RelationshipConsumer {
    return this.relationshipConsumer;
  }

  getStatus(): CounterpartyStatus {
    return this.status;
  }

  // override
  getInformationOwner():
    | { name: string; address: Address }
    | { name: string; country: string } {
    return {
      name: "string",
      address: {
        streetOne: "",
        streetTwo: "",
        postalCode: "",
        city: "",
        region: "",
        country: "",
      },
    };
  }

  setStatus(status: CounterpartyStatus): void {
    this.status = status;
  }

  abstract getName(): string;

  setOwnerName(ownerName: string) {
    this.ownerName = RemoveAccents(ownerName);
  }
}
