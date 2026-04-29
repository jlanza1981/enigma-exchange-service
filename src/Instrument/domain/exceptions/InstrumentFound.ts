import { DomainException } from "../../../Shared/";

export class InstrumentFound extends DomainException {
  name = "instruments_found";
  message = "the instrument already exists";
}
