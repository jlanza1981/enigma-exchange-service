import { GenericException } from "../../../Shared";
import { ICounterpartyRepository } from "../../domain/interfaces/CounterpartyRepository.interface";
import { Counterparty } from "../../domain/Counterparty.abstract";

export class FinderBeneficiaryAssetByAddressAndClientId {
  constructor(
    private readonly beneficiaryRepository: ICounterpartyRepository,
  ) {}

  async run(clientId: string, address: string): Promise<Counterparty> {
    const beneficiary =
      await this.beneficiaryRepository.findByClientIdAndAddressPayment(
        clientId,
        address,
      );

    if (!beneficiary) {
      throw new GenericException("Beneficiary not found");
    }

    return beneficiary;
  }
}
