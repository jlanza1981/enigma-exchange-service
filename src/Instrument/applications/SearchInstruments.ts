import { logger } from "../../app";
import { IInstrumentRepository } from "../domain/interfaces/InstrumentRepository.interface";
import { Instrument } from "../domain/Instrument";

export class SearchInstruments {
  constructor(private readonly instrumentsRepository: IInstrumentRepository) {}

  async run(): Promise<Instrument[]> {
    const instruments: Instrument[] =
      await this.instrumentsRepository.findListInstruments();
    logger.info(`instruments found successfully`);
    return instruments;
  }
}
