import { IProvidersRepository } from "../domain/interfaces/ProvidersRepository.interface";
import { Providers } from "../domain/Providers";
import { logger } from "../../app";

export class searchProviders {
  constructor(private readonly providersRepository: IProvidersRepository) {}

  async run(): Promise<Providers[]> {
    const providers: Providers[] =
      await this.providersRepository.findByProviders();
    logger.info(`Provider List`);
    return providers;
  }
}
