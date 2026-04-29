import { Credentials } from "../domain/types/Credentials.type";
import { IClientRepository } from "../domain/interfaces/ClientRepository.interface";
import { ClientInactive } from "../domain/exceptions/ClientInactive";
import { ClientNotFound } from "../domain/exceptions/ClientNotFound";
import { Client } from "../domain/Client";

export class MakeLogin {
  constructor(private readonly clientRepository: IClientRepository) {}

  static instance(clientRepository: IClientRepository) {
    return new MakeLogin(clientRepository);
  }

  async run(credentials: Credentials): Promise<Client> {
    const validCredentials: Client =
      await this.clientRepository.validateCredencials(credentials);

    if (!validCredentials.isActive()) {
      throw new ClientInactive();
    }
    if (!validCredentials) {
      throw new ClientNotFound();
    }
    return validCredentials;
  }
}
