import factoryAccountInformation from "./FactoryAccountInformation";
import { HttpLayer2Service } from "./httpLayer2Service";
import { IBankingService } from "../../../../Banking/domain/interfaces/BankingService.interface";
import { BankingRails } from "../../../../Banking/domain/BankingRails";
import { InformationBankDTO } from "../../../../Banking/domain/types/InformationBank.type";
import { InformationIntermediaryBankDTO } from "../../../../Banking/domain/types/InformationIntermediaryBank.type";
import { CounterpartyBank } from "../../../../Counterparty/domain/CounterpartyBank";
import { CounterpartyBankDTO } from "../../../../Counterparty/domain/types/CounterpartyBank.type";
import { WithdrawalPurpose } from "../../../../Withdrawals/domain/enums/WithdrawalPurpose.enum";
import { HttpMethod } from "../../../../Shared/domain/types/HttpMethod";
import {
  CounterpartyProfileType,
  CounterpartyStatus,
  CounterpartyType,
} from "../../../../Counterparty";
import { Account } from "../../../../Account/domain/Account";
import { logger } from "../../../../app";
import { Address, HttpStatus } from "../../../../Shared/";
import { LoggerError } from "../../../../Shared/helpers/LoggerError";

export class Leyer2IntegrationServiceFiat
  extends HttpLayer2Service
  implements IBankingService
{
  private static _instance: Leyer2IntegrationServiceFiat;

  constructor() {
    super();
  }

  static instance(): Leyer2IntegrationServiceFiat {
    if (!this._instance) {
      this._instance = new Leyer2IntegrationServiceFiat();
    }

    return this._instance;
  }

  async registerCounterpartyBank(
    client: Account,
    informationOwner: {
      name: string;
      address: Address;
    },
    bankingRails: BankingRails,
    informationBank: InformationBankDTO,
    profileType: CounterpartyProfileType,
    informationIntermediaryBank?: InformationIntermediaryBankDTO,
  ): Promise<CounterpartyBank> {
    let counterpartyType = bankingRails.getCounterpartyType();
    counterpartyType =
      counterpartyType !== undefined
        ? counterpartyType
        : "FIAT_" + bankingRails.getCountryCode();

    const ownerAddress: Address = informationOwner.address;

    this.payload = {
      customer_id: client.getAccountId(),
      counterparty_type: counterpartyType,
      is_international: false,
      supported_rails: [informationBank.networkBank],
      profile: {
        name: informationOwner.name,
        profile_type: profileType,
        address: {
          country_code: ownerAddress.country,
          postal_code: ownerAddress.postalCode,
          city: ownerAddress.city,
          state: ownerAddress.region,
          address_line1: ownerAddress.streetOne,
          address_line2: ownerAddress.streetTwo,
        },
      },
      account_information: factoryAccountInformation(
        bankingRails,
        informationBank,
      ),
    };

    if (informationIntermediaryBank) {
      this.payload["intermediary_bank_information"] = {
        intermediary_type: counterpartyType,
        institution_name: informationIntermediaryBank.bankName,
        swift_bic: informationIntermediaryBank.swiftCode,
        institution_address: {
          country_code: informationIntermediaryBank.address.country,
          postal_code: informationIntermediaryBank.address.postalCode,
          city: informationIntermediaryBank.address.city,
        },
      };
    }

    this.URLEndpoint = "v1/counterparties";
    this.method = HttpMethod.POST;

    logger.info(
      `Payload que se enviara par registrar counterparty fiat ${JSON.stringify(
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
      const counterpartyDTO: CounterpartyBankDTO = {
        profileType: profileType,
        id: counterpartyId,
        assetId:
          process.env.NODE_ENV !== "prod"
            ? "FIAT_TESTNET_USD"
            : "FIAT_MAINNET_USD",
        accountNumber: informationBank.accountNumber,
        counterpartyId: counterpartyId,
        counterpartyType: CounterpartyType.FIAT,
        accountId: client.getAccountId(),
        routingNumber: informationBank.IBANOrRoutingNumber,
        swiftCode: informationBank.swiftCode,
        iban: informationBank.IBANOrRoutingNumber,
        informationOwner: informationOwner,
        informationBank: {
          bankName: informationBank.bankName,
          networkBank: informationBank.networkBank,
          address: informationBank.address,
        },
      };

      if (informationIntermediaryBank) {
        counterpartyDTO.informationIntermediaryBank =
          informationIntermediaryBank;
      }
      return CounterpartyBank.newCounterparty(
        counterpartyDTO,
        CounterpartyStatus.PENDING,
      );
    } catch (e) {
      if (e?.response?.status === HttpStatus.UNAUTHORIZED) {
        await this.auth();
        return await this.registerCounterpartyBank(
          client,
          informationOwner,
          bankingRails,
          informationBank,
          profileType,
          informationIntermediaryBank,
        );
      }

      LoggerError(
        "registerBankDataOfBeneficiary",
        e.message,
        e?.response?.status,
        e?.response?.data,
      );
    }
  }

  /**
   *
   * @param sourceWalletId Es el instructionDepositId
   * @param amount
   * @param counterparty
   * @param description
   * @param purpose
   */
  public async makeWithdrawal(
    sourceWalletId: string,
    amount: number,
    counterparty: CounterpartyBank,
    description: string,
    purpose: WithdrawalPurpose,
  ): Promise<string> {
    let transactionId: string;

    this.payload = {
      amount: amount,
      destination_counterparty_id: counterparty.getCounterpartyId(),
      source_account_id: sourceWalletId,
      withdrawal_rail: counterparty.getInformationBank().networkBank,
      description: description,
      purpose: purpose,
    };
    this.URLEndpoint = "v1/withdrawals";
    this.method = HttpMethod.POST;

    logger.info(
      `makeWithdrawal: Payload que se enviara ${JSON.stringify(this.payload)}`,
    );

    try {
      const response = await this.client.post(
        this.URLEndpoint,
        this.payload,
        await this.getHeader(),
      );
      logger.info(`return makeWithdrawal ${JSON.stringify(response.data)}`);
      transactionId = response.data.data.id;
    } catch (e) {
      if (e?.response?.status === HttpStatus.UNAUTHORIZED) {
        await this.auth();
        return await this.makeWithdrawal(
          sourceWalletId,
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
      this.URLEndpoint = `v1/withdrawals/${transactionId}/accept`;
      this.method = HttpMethod.POST;
      this.payload = [];

      logger.info(
        `makeWithdrawal: aceptar la transferencia  ${this.URLEndpoint}`,
      );

      await this.client.post(
        this.URLEndpoint,
        this.payload,
        await this.getHeader(false),
      );
      logger.info(
        `return makeWithdrawal aceptar ${JSON.stringify(transactionId)}`,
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

  public async getCounterpartyById(counterpartyId: string) {
    this.payload = undefined;
    this.URLEndpoint = `v1/counterparties/${counterpartyId}`;
    this.method = HttpMethod.GET;

    try {
      const response = await this.client.get(
        this.URLEndpoint,
        await this.getHeader(false),
      );

      logger.info(
        "layer2 getCounterpartyById, response.data " +
          JSON.stringify(response.data.data),
      );

      return response.data.data;
    } catch (e) {
      if (e?.response?.status === HttpStatus.UNAUTHORIZED) {
        await this.auth();
        return await this.getCounterpartyById(counterpartyId);
      }

      LoggerError(
        "layer2 lib getCounterpartyById",
        e.message,
        e?.response?.status,
        e?.response?.data,
      );
    }
  }

  public async internalTransfer(
    sourceWalletId: string,
    destinationWalletId: string,
    amount: number,
    description?: string,
  ): Promise<string> {
    this.payload = {
      amount: amount,
      destination_account_id: destinationWalletId,
      source_account_id: sourceWalletId,
      description: description,
    };
    this.URLEndpoint = "v1/transfers";

    let transactionId: string;
    console.log(
      `internalTransfer: Payload que se envia a layer2 para realizar transferencia interna: ${JSON.stringify(
        this.payload,
      )}`,
    );

    try {
      const response = await this.client.post(
        this.URLEndpoint,
        this.payload,
        await this.getHeader(),
      );
      console.log(
        `internalTransfer: Respuesta de layer2 ${JSON.stringify(
          response.data,
        )}`,
      );
      transactionId = response.data.data.id;
    } catch (e) {
      console.log(`Error de layer2 ${JSON.stringify(e.response.data)}`);
      if (e?.response?.status === HttpStatus.UNAUTHORIZED) {
        await this.auth();
        return await this.internalTransfer(
          sourceWalletId,
          destinationWalletId,
          amount,
          description,
        );
      }

      LoggerError(
        "internalTransfer",
        e.message,
        e?.response?.status,
        e?.response?.data,
      );
    }

    try {
      await this.client.post(
        `/v1/transfers/${transactionId}/accept`,
        [],
        await this.getHeader(false),
      );

      return transactionId;
    } catch (e) {
      LoggerError(
        "internalTransfer/accept",
        e.message,
        e?.response?.status,
        e?.response?.data,
      );
    }
  }
}
