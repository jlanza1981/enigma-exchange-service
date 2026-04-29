import { Instruments } from "../../src/Instrument/domain/Instrument";
import { createMock } from "ts-auto-mock";

export default (insturment: string) => {
  return createMock<Instruments>({
    getInstruments: () => insturment,
  });
};
