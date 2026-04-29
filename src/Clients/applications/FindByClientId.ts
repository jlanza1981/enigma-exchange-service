import { IClientRepository } from "../domain/interfaces/ClientRepository.interface";
import { Client } from "../domain/Client";
import { ClientInactive } from "../domain/exceptions/ClientInactive";

export class FindByClientId {
  constructor(private readonly clientRepository: IClientRepository) {}

  async run(ClientId: string): Promise<Client> {
    const client = await this.clientRepository.findByClientId(ClientId);
    if (!client) {
      throw new ClientInactive();
    }
    return client;
  }
}
