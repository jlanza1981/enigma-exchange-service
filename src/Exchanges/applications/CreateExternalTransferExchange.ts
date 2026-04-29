import { IExchangeRepository } from "../domain/interfaces/ExchangeRepository.interface";
import * as process from "process";
import { Instrument } from "../../Instrument/domain/Instrument";
import { ICounterpartyRepository } from "../../Counterparty";
import { WithdrawalRequest } from "../../Withdrawals/domain/WithdrawalRequest";
import { IAccountRepository } from "../../Account/domain/interface/AccountRepository.interface";
import { IWithdrawalRequestRepository } from "../../Withdrawals/domain/interfaces/WithdrawalRequest.interface";
import { IBankingService } from "../../Banking/domain/interfaces/BankingService.interface";
import { IBlockchainService } from "../../Blockchain/interfaces/BlockchainService.interface";
import { ITransactionRepository } from "../../Transaction/domain/interfaces/TransactionRepository.interface";
import { MakeExternalTransfer } from "../../Withdrawals/applications/MakeExternalTransfer";
import { WithdrawalAssetPayload } from "../../Withdrawals/domain/types/WithdrawalAssetPayload.type";
import assetsFiat from "../../Asset/assetsFiat";
import { WithdrawalPayload } from "../../Withdrawals/domain/types/WithdrawalPayload.type";
import { CounterpartyBank } from "../../Counterparty/domain/CounterpartyBank";
import { CounterpartyAsset } from "../../Counterparty/domain/CounterpartyAsset";
import { MakeExternalTransferAssets } from "../../Withdrawals/applications/MakeExternalTransferAssets";
import { logger } from "../../app";
import { ExchangeStatus } from "../domain/enums/ExchangeStatus.enum";
import { Exchange } from "../domain/exchange";
import { MakeExternalTransferRequest } from "../../Transaction/applications/MakeExternalTransferRequest";
import { IAssetRepository } from "../../Asset";
import { IInstrumentRepository } from "../../Instrument/domain/interfaces/InstrumentRepository.interface";

export class CreateExternalTransferExchange {
  constructor(
    private readonly exchangeRepository: IExchangeRepository,
    private readonly instrumentRepository: IInstrumentRepository,
    private readonly counterpartyRepository: ICounterpartyRepository,
    private readonly accountRepository: IAccountRepository,
    private readonly withdrawalRequest: IWithdrawalRequestRepository,
    private readonly apiBanking: IBankingService,
    private readonly apiAsset: IBlockchainService,
    private readonly transactionRepository: ITransactionRepository,
    private readonly assetRepository: IAssetRepository,
  ) {}

  async run(assetCodeSource: string) {
    const exchanges: Exchange[] =
      await this.exchangeRepository.findByExchangeByAssetcodeInProcessingSource(
        ExchangeStatus.PENDING,
        assetCodeSource,
      );

    for (const exchange of exchanges) {
      const instrument: Instrument =
        await this.instrumentRepository.findInstrumentByCodeAndProvider(
          exchange.getInstrument(),
          process.env.ENIGMA_PROVIDER_ID,
        );

      const accountOrigin = instrument.getPaymentInstructions();

      logger.info("instructionWithdrawal " + accountOrigin);

      const instrumentsFiat = assetsFiat().find(
        (c: any) => c.name === exchange.getSourceDetailsExchange().assetCode,
      );

      const withdrawalRequest = await new MakeExternalTransferRequest(
        this.accountRepository,
        this.assetRepository,
        this.withdrawalRequest,
        this.counterpartyRepository,
      ).run(
        accountOrigin,
        exchange.getSourceDetailsExchange().amountDebit,
        exchange.getSourceDetailsExchange().assetCode,
        "exchangeId payment " + exchange.getExchangeId(),
        process.env.LEYER2_PROVIDER_ID,
      );

      if (instrumentsFiat !== undefined) {
        await this.sendExternalTranferFiat(
          accountOrigin,
          withdrawalRequest,
          exchange,
        );
      } else {
        await this.sendExternalTranferAsset(
          accountOrigin,
          withdrawalRequest,
          exchange,
        );
      }
      exchange.setStatus(ExchangeStatus.PAYMENT_IN_PROCESS);
      this.exchangeRepository.upsert(exchange);
    }
  }

  private async sendExternalTranferFiat(
    account: string,
    withdrawalRequest: WithdrawalRequest,
    exchange: Exchange,
  ) {
    const payloadExternalTranfer: WithdrawalPayload = {
      instructionForDeposit: account,
      amount: withdrawalRequest.getAmount(),
      counterparty: withdrawalRequest.getCounterparty() as CounterpartyBank,
      reference: withdrawalRequest.getReference(),
      purpose: withdrawalRequest.getPurpose(),
      accountId: account,
      assetCode: exchange.getSourceDetailsExchange().assetCode,
    };
    await new MakeExternalTransfer(
      this.apiBanking,
      this.transactionRepository,
      this.accountRepository,
    ).run(payloadExternalTranfer);
  }

  private async sendExternalTranferAsset(
    account: string,
    withdrawalRequest: WithdrawalRequest,
    exchange: Exchange,
  ) {
    const payloadExternalTranfer: WithdrawalAssetPayload = {
      instructionForDeposit: account,
      amount: withdrawalRequest.getAmount(),
      counterparty: withdrawalRequest.getCounterparty() as CounterpartyAsset,
      reference: withdrawalRequest.getReference(),
      purpose: withdrawalRequest.getPurpose(),
      accountId: account,
      assetCode: exchange.getSourceDetailsExchange().assetCode,
    };
    await new MakeExternalTransferAssets(
      this.apiAsset,
      this.transactionRepository,
      this.accountRepository,
      this.exchangeRepository,
    ).run(payloadExternalTranfer, exchange);
  }
}
