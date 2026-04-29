import { DomainException } from "../../../Shared/";

export class ClientFound extends DomainException {
  name = "client_found";
  message = "the client was found";
}
