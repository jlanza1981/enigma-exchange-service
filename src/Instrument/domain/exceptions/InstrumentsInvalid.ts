import { DomainException } from "../../../Shared/";

export class InstrumentsInvalid extends DomainException {
  name = "instruments_invalid";
  message = "invalid instruments";
}
