import { DomainException } from "../../../Shared/";

export class ExchangeNotFound extends DomainException {
  name = "exchange_not_found";
  message = "ExchangeId is not exist";
}
