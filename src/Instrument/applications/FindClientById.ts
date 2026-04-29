import { InstrumentsInvalid } from "../domain/exceptions/InstrumentsInvalid";
import { IInstrumentRepository } from "../domain/interfaces/InstrumentRepository.interface";
import { Instrument } from "../domain/Instrument";

export class FindClientById {
  constructor(private readonly instrumentsRepository: IInstrumentRepository) {}

  async run(instrumentId: string, providerId: string): Promise<Instrument> {
    const instruments =
      await this.instrumentsRepository.findInstrumentByCodeAndProvider(
        instrumentId,
        providerId,
      );
    if (!instruments) {
      throw new InstrumentsInvalid();
    }
    return instruments;
  }
}
