import { Instrument } from "../Instrument";

export interface IInstrumentRepository {
  findListInstruments(): Promise<Instrument[]>;

  findInstrumentByCodeAndProvider(
    instrumentCode: string,
    providerId: string,
  ): Promise<Instrument>;

  upsert(instruments: Instrument): Promise<void>;
}
