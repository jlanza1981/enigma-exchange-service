import { Credentials } from "../types/Credentials.type";
import { Client } from "../Client";
import { FeeSwapDTO } from "../../../SystemConfiguration";

export interface IClientRepository {
  findByClientId(clientId: string): Promise<Client>;

  findClientByName(clientName: string): Promise<Client>;

  upsert(client: Client): Promise<void>;

  validateCredencials(credentials: Credentials): Promise<Client | undefined>;

  updateFeeSwap(clientId: string, feeSwap: FeeSwapDTO): Promise<void>;
}
