import { DomainException } from "../../../Shared/";

export class AccountNotFound extends DomainException {
  name = "account_not_found";
  message = "Account not found";
}
