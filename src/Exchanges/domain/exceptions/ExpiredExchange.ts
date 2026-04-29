import { DomainException } from "../../../Shared/";

export class ExpiredExchange extends DomainException {
  name = "exchange_not_found";
  message = "Your exchange may have expired or does not exist";
}
