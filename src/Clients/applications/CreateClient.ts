import { logger } from "../../app";
import { ClientsType } from "../domain/types/Clients.type";
import { IClientRepository } from "../domain/interfaces/ClientRepository.interface";
import { Client } from "../domain/Client";
import { ClientFound } from "../domain/exceptions/ClientFound";

export class CreateClient {
  constructor(private readonly clientRepository: IClientRepository) {}

  async run(client: ClientsType): Promise<void> {
    const clientExists = await this.clientRepository.findClientByName(
      client.name,
    );
    if (clientExists) {
      throw new ClientFound();
    }
    let newClient = await Client.newClient(client);
    await this.clientRepository.upsert(newClient);
    logger.info(`exchanges executed successfully`);
  }
}
