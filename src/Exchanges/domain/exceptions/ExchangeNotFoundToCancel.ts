import { DomainException } from "../../../Shared/";

export class ExchangeNotFoundToCancel extends DomainException {
  name = "exchange_not_found_to_cancel";
  message = "There are no exchanges to cancel";
}
