import { DomainException } from "../../../Shared/";

export class ProviderNotFound extends DomainException {
  name = "provider_not_found";
  message = "he provider is not registered in the system.";
}
