import { DomainException } from "../../../Shared/";

export class ClientInactive extends DomainException {
  name = "client_inactive";

  constructor() {
    super();
    this.message = `Client inactive.`;
  }
}
