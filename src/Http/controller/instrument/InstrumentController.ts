import { ExceptionResponse, HttpStatus } from "../../../Shared";
import { logger } from "../../../app";
import { CreateInstrument } from "../../../Instrument/applications/CreateInstrument";
import { InstrumentRepository } from "../../../Instrument/infrastructure/persistence/InstrumentRepository";
import { payloadNewInstrument } from "../../../Instrument/domain/types/payloadNewInstrument.type";

export class InstrumentController {
  static async create(instrument: payloadNewInstrument, answer: any) {
    try {
      await new CreateInstrument(InstrumentRepository.instance()).run(
        instrument,
      );

      answer
        .status(HttpStatus.OK)
        .send({ message: "successfully registered instrument" });
    } catch (e) {
      logger.error(`create Instrument error ${JSON.stringify(e)}`);
      ExceptionResponse(e, answer);
    }
  }
}
