import { Providers } from "../Providers";

export interface IProvidersRepository {
  findByProviders(): Promise<Providers[]>;

  findProvidersById(providersId: string): Promise<Providers>;

  upsert(providers: Providers): Promise<void>;
}
