import { DomainException } from "../../../Shared/";

export class AccountFound extends DomainException {
  name = "account_found";
  message = "the account already exists";
}
