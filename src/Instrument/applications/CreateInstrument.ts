import { logger } from "../../app";
import { IInstrumentRepository } from "../domain/interfaces/InstrumentRepository.interface";
import { Instrument } from "../domain/Instrument";
import { payloadNewInstrument } from "../domain/types/payloadNewInstrument.type";
import { InstrumentFound } from "../domain/exceptions/InstrumentFound";

export class CreateInstrument {
  constructor(private readonly instrumentsRepository: IInstrumentRepository) {}

  async run(data: payloadNewInstrument): Promise<void> {
    const instrument =
      await this.instrumentsRepository.findInstrumentByCodeAndProvider(
        data.instrument,
        data.liquidityProviderId,
      );

    if (!instrument) {
      let newInstrument = Instrument.newInstrument(data);
      await this.instrumentsRepository.upsert(newInstrument);
      logger.info(`Instruments registrado con exito`);
    } else {
      throw new InstrumentFound();
    }
  }
}
