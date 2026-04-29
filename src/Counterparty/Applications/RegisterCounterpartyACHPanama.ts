import { v4 } from "uuid";
import { ICounterpartyRepository } from "../domain/interfaces/CounterpartyRepository.interface";
import { IAssetRepository } from "../../Asset";
import { BeneficiaryAchPanamaRequest } from "../domain/types/BeneficiaryAchPanamaRequest";
import { InstructionsAchPabType } from "../../Account/domain/types/InstructionsAchPab.type";
import { CounterpartyAchPabDTOType } from "../domain/types/CounterpartyAchPabDTO.type";
import * as process from "process";
import { CounterpartyType } from "../domain/enums/CounterpartyType.enum";
import { CounterpartyStatus } from "../domain/enums/CounterpartyStatus.enum";
import { CounterpartyAchPab } from "../domain/CounterpartyAchPab";

export class RegisterCounterpartyACHPanama {
  constructor(
    private readonly beneficiaryRepository: ICounterpartyRepository,
    private readonly assetRepository: IAssetRepository,
  ) {}

  async run(counterpartyAchPanama: BeneficiaryAchPanamaRequest) {
    console.log(
      `RegisterExternalACHBeneficiary ${JSON.stringify({ ...counterpartyAchPanama })}`,
    );

    // todo validate if account number is already registered
    const assetCode = "USD_PA";
    const asset = await this.assetRepository.findAssetByCode(
      assetCode,
      process.env.ENIGMA_PROVIDER_ID,
    );

    const instructions: InstructionsAchPabType = {
      label: "ACH USD Panama",
      holderEmail: counterpartyAchPanama.holderEmail,
      accountDestinationNumber: counterpartyAchPanama.accountDestinationNumber,
      bankName: counterpartyAchPanama.bankName,
      productType: counterpartyAchPanama.productType,
      holderId: counterpartyAchPanama.holderId,
      holderName: counterpartyAchPanama.holderName,
    };

    const payload: CounterpartyAchPabDTOType = {
      informationOwner: {
        address: undefined,
        name: counterpartyAchPanama.holderName,
      },
      achInstructions: instructions,
      accountId: counterpartyAchPanama.accountId,
      counterpartyId: v4(),
      counterpartyType: CounterpartyType.FIAT,
      status: CounterpartyStatus.ACTIVE,
      assetId: asset.getAssetId(),
    };

    const counterparty: CounterpartyAchPab = CounterpartyAchPab.newCounterparty(
      payload,
      false,
    );

    await this.beneficiaryRepository.upsert(counterparty);
    if (counterpartyAchPanama.counterpartyId) {
      await this.beneficiaryRepository.delete(
        counterpartyAchPanama.counterpartyId,
      );
      console.log(
        `Borrando counterpartyId ${counterpartyAchPanama.counterpartyId}`,
      );
    }
    console.log(`Counterparty registrado con exito`);
  }
}
