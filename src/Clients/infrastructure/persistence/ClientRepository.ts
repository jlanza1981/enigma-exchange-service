import { Credentials } from "src/Clients/domain/types/Credentials.type";
import { MongoClientFactory, MongoRepository } from "../../../Shared";
import { IClientRepository } from "../../domain/interfaces/ClientRepository.interface";
import { Client } from "../../domain/Client";
import { FeeSwapDTO } from "../../../SystemConfiguration";

export class ClientRepository
  extends MongoRepository<Client>
  implements IClientRepository
{
  private static _instance: ClientRepository;

  constructor() {
    super(MongoClientFactory.createClient());
  }

  public static instance(): ClientRepository {
    if (this._instance) {
      return this._instance;
    }
    this._instance = new ClientRepository();
    return this._instance;
  }

  collectionName(): string {
    return "clients";
  }

  async validateCredencials(
    credentials: Credentials,
  ): Promise<Client | undefined> {
    const collection = await this.collection();
    const credencial = await collection.findOne(credentials);
    if (!credencial) {
      return undefined;
    }
    return Client.fromPrimitives(credencial._id.toString(), { ...credencial });
  }

  async findByClientId(clientId: string): Promise<Client> {
    const collection = await this.collection();
    const result: any = await collection.findOne({ clientId: clientId });
    if (!result) {
      return undefined;
    }
    return Client.fromPrimitives(result._id.toString(), { ...result });
  }

  async upsert(client: Client): Promise<void> {
    await this.persist(client.getId(), client);
  }

  async updateFeeSwap(clientId: string, feeSwap: FeeSwapDTO): Promise<void> {
    const collection = await this.collection();

    await collection.updateOne(
      { clientId: clientId },
      {
        $set: {
          feeSwap: feeSwap,
        },
      },
    );
  }

  async findClientByName(clientName: string): Promise<Client> {
    const collection = await this.collection();
    const result: any = await collection.findOne({ name: clientName });
    if (!result) {
      return undefined;
    }
    return Client.fromPrimitives(result._id.toString(), { ...result });
  }
}
