import { TypeAccount } from "./enums/TypeAccount.enum";
import { AccountType } from "./types/Account.type";
import { AggregateRoot } from "../../Shared/domain/AggregateRoot";

export class Account extends AggregateRoot {
  private id?: string;
  private accountId: string;
  private providerBankId: string;
  private assetCode: string;
  private accountType: TypeAccount;
  private createdAt: Date;

  static newAccount(newAccount: AccountType): Account {
    const a = new Account();
    a.accountId = newAccount.accountId;
    a.providerBankId = newAccount.providerBankId;
    a.assetCode = newAccount.assetCode;
    a.accountType = newAccount.accountType;
    a.createdAt = new Date();
    return a;
  }

  static fromPrimitives(id: string, data: any): Account {
    const a = new Account();
    a.id = id;
    a.accountId = data.accountId;
    a.providerBankId = data.providerBankId;
    a.assetCode = data.assetCode;
    a.accountType = data.accountType;
    a.createdAt = data.createdAt;
    return a;
  }

  getId(): string {
    return this.id;
  }

  getProviderBankId(): string {
    return this.providerBankId;
  }

  getAccountId(): string {
    return this.accountId;
  }

  getAssetCode(): string {
    return this.assetCode;
  }

  toPrimitives(): any {
    return {
      providerBankId: this.providerBankId,
      accountId: this.accountId,
      assetCode: this.assetCode,
      accountType: this.accountType,
      createdAt: this.createdAt,
    };
  }
}
