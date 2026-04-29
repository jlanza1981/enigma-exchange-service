import { Counterparty } from "../../Counterparty";
import { v4 } from "uuid";
import {
  amountValueObject,
  GenericException,
  WithdrawalStatus,
} from "../../Shared";
import { WithdrawalPurpose } from "./enums/WithdrawalPurpose.enum";
import { WithdrawalType } from "./enums/WithdrawalType.enum";
import { Account } from "../../Account/domain/Account";
import { AggregateRoot } from "../../Shared/domain/AggregateRoot";

export class WithdrawalRequest extends AggregateRoot {
  private id?: string;
  private withdrawalId: string;
  private accountId: string;
  private amount: number;
  private reference: string;
  private status: WithdrawalStatus;
  private withdrawalType: WithdrawalType;
  private observation?: string;
  private createdAt: Date;
  private dateWasProcessed?: Date;
  private counterparty: Counterparty;
  private withdrawalPurpose?: WithdrawalPurpose;

  static createNewWithdrawalRequest(
    account: Account,
    counterparty: Counterparty,
    amount: amountValueObject,
    reference: string,
    withdrawalType: WithdrawalType = WithdrawalType.EXTERNAL,
    withdrawalPurpose?: WithdrawalPurpose,
  ): WithdrawalRequest {
    const w: WithdrawalRequest = new WithdrawalRequest();

    w.withdrawalId = v4();
    w.accountId = account.getAccountId();
    w.counterparty = counterparty;
    w.amount = amount.getValue();
    w.reference = reference;
    w.status = WithdrawalStatus.PENDING;
    w.createdAt = new Date();
    w.withdrawalType = withdrawalType;

    if (withdrawalType === WithdrawalType.EXTERNAL) {
      if (!withdrawalPurpose) {
        throw new GenericException(
          "The purpose of the external transfer is required.",
        );
      }
      w.withdrawalPurpose = withdrawalPurpose;
    }

    return w;
  }

  static fromPrimitives(
    id: string,
    plainData: any,
    counterparty: Counterparty,
  ): WithdrawalRequest {
    const w: WithdrawalRequest = new WithdrawalRequest();

    w.id = id;
    w.accountId = plainData.accountId;
    w.amount = plainData.amount;
    w.counterparty = counterparty;
    w.reference = plainData.reference;
    w.status = plainData.status;
    w.withdrawalType = plainData.withdrawalType;
    w.observation = plainData.observation ?? null;
    w.createdAt = plainData.createdAt;
    w.dateWasProcessed = plainData.dateWasProcessed ?? null;
    w.withdrawalPurpose = plainData.withdrawalPurpose ?? null;

    return w;
  }

  getId(): string {
    return this.id;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getReference(): string {
    return this.reference;
  }

  getAccountId(): string {
    return this.accountId;
  }

  markAsProcessed(): WithdrawalRequest {
    this.status = WithdrawalStatus.PROCESSED;
    this.dateWasProcessed = new Date();
    return this;
  }

  flagWithProcessingError(observation: string): WithdrawalRequest {
    this.status = WithdrawalStatus.PROCESS_WITH_ERROR;
    this.observation = observation;
    return this;
  }

  setUpdateStatus(status: WithdrawalStatus): WithdrawalRequest {
    this.status = status;
    return this;
  }

  getWithdrawalId(): string {
    return this.withdrawalId;
  }

  isInternal(): boolean {
    return this.withdrawalType === WithdrawalType.INTERNAL;
  }

  getAmount() {
    return this.amount;
  }

  getCounterparty(): Counterparty {
    return this.counterparty;
  }

  getPurpose(): WithdrawalPurpose {
    return this.withdrawalPurpose;
  }

  toPrimitives(): any {
    return {
      withdrawalId: this.withdrawalId,
      accountId: this.accountId,
      amount: this.amount,
      counterparty: this.counterparty,
      reference: this.reference,
      status: this.status,
      withdrawalType: this.withdrawalType,
      observation: this.observation,
      createdAt: this.createdAt,
      processingDate: this.dateWasProcessed,
      withdrawalPurpose: this.withdrawalPurpose,
    };
  }
}
