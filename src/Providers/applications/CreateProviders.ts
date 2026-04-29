import { logger } from "../../app";
import { IProvidersRepository } from "../domain/interfaces/ProvidersRepository.interface";
import { Providers } from "../domain/Providers";
import { ProviderTypes } from "../domain/types/ProviderTypes.enum";

export class createProviders {
  constructor(private readonly providersRepository: IProvidersRepository) {}

  async run(nameProviders: string, type: ProviderTypes): Promise<void> {
    let newProvider = Providers.newProvider(nameProviders, type);
    await this.providersRepository.upsert(newProvider);
    logger.info(`Provider successfully registered`);
  }
}
