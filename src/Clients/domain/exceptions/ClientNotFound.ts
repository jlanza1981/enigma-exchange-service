import { DomainException } from "../../../Shared/";

export class ClientNotFound extends DomainException {
  name = "client_not_found";
  message = "the client was not found";
}
