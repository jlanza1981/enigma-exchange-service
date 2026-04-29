import { logger } from "../../app";
import { IWithdrawalRequestRepository } from "../../Withdrawals/domain/interfaces/WithdrawalRequest.interface";
import { CounterpartyFound, ICounterpartyRepository } from "../../Counterparty";
import { Asset, IAssetRepository } from "../../Asset";
import { WithdrawalRequest } from "../../Withdrawals/domain/WithdrawalRequest";
import { amountValueObject } from "../../Shared";
import { WithdrawalType } from "../../Withdrawals/domain/enums/WithdrawalType.enum";
import { WithdrawalPurpose } from "../../Withdrawals/domain/enums/WithdrawalPurpose.enum";
import { SearchCounterpartyExternal } from "../../Counterparty/Applications/searches/SearchCounterpartyExternal";
import { IAccountRepository } from "../../Account/domain/interface/AccountRepository.interface";
import { Account } from "../../Account/domain/Account";
import { FindByAccountId } from "../../Account/applications/FindByAccountId";

import assetsFiat from "../../Asset/assetsFiat";

export class MakeExternalTransferRequest {
  constructor(
    private readonly accountRepository: IAccountRepository,
    private readonly assetRepository: IAssetRepository,
    private readonly withdrawalRequest: IWithdrawalRequestRepository,
    private readonly counterpartyRepository: ICounterpartyRepository,
  ) {}

  async run(
    clientIdOrigin: string,
    amount: number,
    assetCode: string,
    reference: string,
    provider: string,
    clientIdDestination?: string,
  ): Promise<WithdrawalRequest> {
    logger.info(
      `Iniciando la transferencia interna origin: ${clientIdOrigin} destino: clientIdDestination ${clientIdDestination}, monto: ${amount} assetCode: ${assetCode} referencia: ${reference}`,
    );
    const instrumentsFiat = assetsFiat().find((c: any) => c.name === assetCode);
    const fiat: boolean = instrumentsFiat != undefined;
    const clientOrigin: Account = await new FindByAccountId(
      this.accountRepository,
    ).run(clientIdOrigin);

    const asset: Asset = await this.assetRepository.findAssetByCode(
      assetCode,
      provider,
    );

    const counterparty = await new SearchCounterpartyExternal(
      this.counterpartyRepository,
    ).run(clientOrigin, asset, fiat);

    if (!counterparty) {
      throw new CounterpartyFound();
    }

    const withdrawalRequest: WithdrawalRequest =
      WithdrawalRequest.createNewWithdrawalRequest(
        clientOrigin,
        counterparty,
        amountValueObject.create(amount),
        reference,
        WithdrawalType.EXTERNAL,
        WithdrawalPurpose.TRADE_TRANSACTIONS,
      );
    await this.withdrawalRequest.upsert(withdrawalRequest);
    logger.info(
      `solicitud de transferencia creada ${JSON.stringify(withdrawalRequest.getWithdrawalId())}`,
    );

    return withdrawalRequest;
  }
}
