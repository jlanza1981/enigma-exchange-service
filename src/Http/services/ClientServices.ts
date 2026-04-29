import { Credentials } from "../../Clients/domain/types/Credentials.type";
import { FindClientByCredentials } from "../../Clients/applications/FindClientByCredentials";
import { IClientRepository } from "../../Clients/domain/interfaces/ClientRepository.interface";
import { MakeLogin } from "../../Clients/applications/MakeLogin";
import { Client } from "../../Clients/domain/Client";

export class ClientServices {
  constructor(readonly clientRepository: IClientRepository) {}

  async login(UserCredentials: Credentials): Promise<any> {
    const client = await MakeLogin.instance(this.clientRepository).run(
      UserCredentials,
    );
    return {
      client,
    };
  }

  async findClienteByCredentials(credentials: Credentials): Promise<Client> {
    const client: Client = await new FindClientByCredentials(
      this.clientRepository,
    ).run(credentials);
    return client;
  }
}
