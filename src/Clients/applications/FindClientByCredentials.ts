import { Credentials } from "../domain/types/Credentials.type";
import { IClientRepository } from "../domain/interfaces/ClientRepository.interface";
import { ClientNotFound } from "../domain/exceptions/ClientNotFound";
import { Client } from "../domain/Client";

export class FindClientByCredentials {
  constructor(private readonly clientRepository: IClientRepository) {}

  async run(credentials: Credentials): Promise<Client> {
    const client = await this.clientRepository.validateCredencials(credentials);
    if (!client) {
      throw new ClientNotFound();
    }
    return client;
  }
}
