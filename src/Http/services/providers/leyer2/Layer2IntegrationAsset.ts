import { HttpLayer2Service } from "./httpLayer2Service";
import { IBlockchainService } from "../../../../Blockchain/interfaces/BlockchainService.interface";
import { HttpMethod } from "../../../../Shared/domain/types/HttpMethod";
import { WithdrawalPurpose } from "../../../../Withdrawals/domain/enums/WithdrawalPurpose.enum";
import { WalletInformationDTO } from "../../../../Counterparty/domain/types/WalletInformation.type";
import { Account } from "../../../../Account/domain/Account";
import { OriginAccount } from "../../../../Account/domain/enums/OriginAccount.enum";
import { CounterpartyProfileType } from "../../../../Counterparty";
import { CounterpartyAsset } from "../../../../Counterparty/domain/CounterpartyAsset";
import { logger } from "../../../../app";
import { CounterpartyStatus } from "../../../../Counterparty/domain/enums/CounterpartyStatus.enum";
import { HttpStatus } from "../../../../Shared/domain/enums/HttpStatus";
import { LoggerError } from "../../../../Shared/helpers/LoggerError";

export class Layer2IntegrationAsset
  extends HttpLayer2Service
  implements IBlockchainService
{
  private static _instance: Layer2IntegrationAsset;

  constructor() {
    super();
  }

  static instance(): Layer2IntegrationAsset {
    if (!this._instance) {
      this._instance = new Layer2IntegrationAsset();
    }

    return this._instance;
  }

  async registerCounterpartyAsset(
    client: Account,
    informationOwner: {
      name: string;
      country: string;
    },
    informationWallet: WalletInformationDTO,
  ): Promise<CounterpartyAsset> {
    const profileType =
      informationWallet.originAccount === OriginAccount.INSTITUTION
        ? CounterpartyProfileType.CORPORATION
        : CounterpartyProfileType.INDIVIDUAL;

    this.payload = {
      customer_id: client.getAccountId(),
      counterparty_type: "CRYPTO",
      is_international: false,
      supported_rails: ["CRYPTO"],
      profile: {
        name: informationOwner.name,
        profile_type: profileType,
        address: {
          country_code: informationOwner.country,
        },
        relationship_to_customer: informationWallet.relationshipConsumer,
      },
      wallet_information: {
        asset_type_id: informationWallet.assetId,
        blockchain_address: informationWallet.address,
        wallet_type: informationWallet.originAccount,
        institution_name: undefined,
        institution_address: undefined,
      },
    };

    if (informationWallet.originAccount === OriginAccount.INSTITUTION) {
      this.payload.wallet_information = {
        ...this.payload.wallet_information,
        institution_name: informationWallet.institutionName,
        institution_address: informationWallet.institutionAddress,
      };
    } else {
      delete this.payload.wallet_information.institution_name;
      delete this.payload.wallet_information.institution_address;
    }
    this.URLEndpoint = "v1/counterparties";
    this.method = HttpMethod.POST;
    logger.info(
      `Payload que se enviara par registrar counterparty asset ${JSON.stringify(
        this.payload,
      )}`,
    );
    try {
      const response = await this.client.post(
        this.URLEndpoint,
        this.payload,
        await this.getHeader(),
      );
      const counterpartyId = response.data.data.id;

      return CounterpartyAsset.newCounterparty(
        counterpartyId,
        client,
        informationOwner.name,
        informationOwner.country,
        informationWallet,
        profileType,
        CounterpartyStatus.PENDING,
        false,
      );
    } catch (e) {
      if (e?.response?.status === HttpStatus.UNAUTHORIZED) {
        await this.auth();
        return await this.registerCounterpartyAsset(
          client,
          informationOwner,
          informationWallet,
        );
      }
      LoggerError(
        "registerAssetDataOfBeneficiary",
        e.message,
        e?.response?.status,
        e?.response?.data,
      );
    }
  }

  public async makeWithdrawal(
    instructionForDepositId: string,
    amount: number,
    counterparty: CounterpartyAsset,
    description: string,
    purpose: WithdrawalPurpose,
  ): Promise<string> {
    let transactionId: string;

    this.payload = {
      amount: amount,
      destination_counterparty_id: counterparty.getCounterpartyId(),
      source_account_id: instructionForDepositId,
      withdrawal_rail: "CRYPTO",
      description: description,
      purpose: purpose,
    };
    this.URLEndpoint = "v1/withdrawals";
    this.method = HttpMethod.POST;

    console.log(
      `makeWithdrawal: Payload para la solicitud de retiro ${JSON.stringify(
        this.payload,
      )}`,
    );

    try {
      const response = await this.client.post(
        this.URLEndpoint,
        this.payload,
        await this.getHeader(),
      );

      transactionId = response.data.data.id;
    } catch (e) {
      if (e?.response?.status === HttpStatus.UNAUTHORIZED) {
        await this.auth();
        return await this.makeWithdrawal(
          instructionForDepositId,
          amount,
          counterparty,
          description,
          purpose,
        );
      }

      LoggerError(
        "makeWithdrawal",
        e.message,
        e?.response?.status,
        e?.response?.data,
      );
    }

    try {
      console.log(`makeWithdrawal: aceptar la transferencia ${transactionId}`);

      await this.client.post(
        `v1/withdrawals/${transactionId}/accept`,
        [],
        await this.getHeader(false),
      );

      return transactionId;
    } catch (e) {
      LoggerError(
        "makeWithdrawal/accept",
        e.message,
        e?.response?.status,
        e?.response?.data,
      );
    }
  }
}
