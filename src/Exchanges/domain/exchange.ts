import { AggregateRoot } from "../../Shared/domain/AggregateRoot";
import { IdentifyEntityAdapter } from "../../Shared/adapters/IdentifyEntity.adapter";
import { ExchangeStatus } from "./enums/ExchangeStatus.enum";
import { OperationType } from "./enums/OperationType.enum";

export class Exchange extends AggregateRoot {
  private amountBase: number;
  private id?: string;
  private clientId: string;
  private exchangeId: string;
  private type: OperationType;
  private initialPrice: number;
  private status: ExchangeStatus;
  private instrument: string;
  private createdAt: Date;
  private completedAt?: Date;
  private numOrder?: string;
  private sourceDetails: {
    assetCode: string;
    amountDebit: number;
    amountWithCommission: number;
  };
  private destinationDetails: {
    assetCode: string;
    amountCredit: number;
    price: number;
  };
  private settlementId: string;
  private feeVoldemort: number;
  private feePercentageVoldemort: number;

  static newExchange(dataExchange): Exchange {
    const e: Exchange = new Exchange();
    e.clientId = dataExchange.clientId.getClientId();
    e.exchangeId = IdentifyEntityAdapter.get();
    e.type = dataExchange.type;
    e.initialPrice = dataExchange.price;
    e.sourceDetails = {
      assetCode: dataExchange.sourceDetails.assetCode,
      amountDebit: dataExchange.sourceDetails.amountDebit,
      amountWithCommission: dataExchange.sourceDetails.amountWithCommission,
    };
    e.destinationDetails = {
      assetCode: dataExchange.destinationDetails.assetCode,
      amountCredit: dataExchange.destinationDetails.amountCredit,
      price: dataExchange.destinationDetails.price,
    };
    e.status = ExchangeStatus.REQUESTED;
    e.instrument = dataExchange.instrument;
    e.createdAt = new Date();
    if (dataExchange.sourceDetails.assetCode === "USD") {
      e.feePercentageVoldemort = dataExchange.clientId
        .getFeeSwap()
        .getFeeForBuy();
      e.amountBase = dataExchange.sourceDetails.amountDebit;
    } else {
      e.feePercentageVoldemort = dataExchange.clientId
        .getFeeSwap()
        .getFeeForSell();
      e.amountBase = dataExchange.destinationDetails.amountCredit;
    }
    e.calculateFee();

    return e;
  }

  static fromPrimitives(id: string, data: any): Exchange {
    const e = new Exchange();
    e.id = id;
    e.clientId = data.clientId;
    e.exchangeId = data.exchangeId;
    e.type = data.type;
    e.initialPrice = data.initialPrice;
    e.sourceDetails = {
      assetCode: data.sourceDetails.assetCode,
      amountDebit: data.sourceDetails.amountDebit,
      amountWithCommission: data.sourceDetails.amountWithCommission,
    };
    e.destinationDetails = {
      assetCode: data.destinationDetails.assetCode,
      amountCredit: data.destinationDetails.amountCredit,
      price: data.destinationDetails.price,
    };
    e.status = data.status;
    e.instrument = data.instrument;
    e.createdAt = data.createdAt;
    e.completedAt = data.completedAt;
    e.settlementId = data.settlementId;
    e.amountBase = data.amountBase;
    e.feeVoldemort = data.feeVoldemort;
    e.feePercentageVoldemort = data.feePercentageVoldemort;
    e.numOrder = data.numOrder;
    return e;
  }

  getId(): string {
    return this.id;
  }

  getClientId(): string {
    return this.clientId;
  }

  getExchangeId(): string {
    return this.exchangeId;
  }

  getCreateAt(): Date {
    return this.createdAt;
  }

  getNumOrder(): string {
    return this.numOrder;
  }

  getInstrument(): string {
    return this.instrument;
  }

  getType(): string {
    return this.type;
  }

  getStatus(): ExchangeStatus {
    return this.status;
  }

  getSourceDetailsExchange() {
    return {
      assetCode: this.sourceDetails.assetCode,
      amountDebit: this.sourceDetails.amountDebit,
      amountWithCommission: this.sourceDetails.amountWithCommission,
    };
  }

  getdestinationDetailsExchange() {
    return {
      assetCode: this.destinationDetails.assetCode,
      amountCredit: this.destinationDetails.amountCredit,
      price: this.destinationDetails.price,
    };
  }

  getAmountBase() {
    return this.amountBase;
  }

  getFeeVoldemort() {
    return this.feeVoldemort;
  }

  setStatus(status: ExchangeStatus): Exchange {
    this.status = status;
    return this;
  }

  markAsNotifyPaymentInProcessing(): Exchange {
    this.status = ExchangeStatus.NOTIFY_PAYMENT_IN_PROCESS;
    this.completedAt = new Date();
    return this;
  }

  setNumOrder(numOrder: string): Exchange {
    this.numOrder = numOrder;
    return this;
  }

  setDestinationDetails(amountCredit, price): Exchange {
    this.destinationDetails.amountCredit = amountCredit;
    this.destinationDetails.price = price;
    return this;
  }

  setAmountCredit(amountCredit: number): Exchange {
    this.destinationDetails.amountCredit = amountCredit;
    return this;
  }

  setSourceDetailsAmountWithCommission(amountWithCommission: number): Exchange {
    this.sourceDetails.amountWithCommission = amountWithCommission;
    return this;
  }

  setAmountBase(amountBase: number): Exchange {
    this.amountBase = amountBase;
    return this;
  }

  calculateFee(): Exchange {
    if (
      this.destinationDetails.assetCode !== "USDT" &&
      this.sourceDetails.assetCode !== "USDT"
    ) {
      this.feeVoldemort =
        (this.destinationDetails.amountCredit * this.feePercentageVoldemort) /
        100;
      return this;
    }

    const percentageAPIProvider =
      this.calculatePercentageChargedByAPIProvider();

    const finalPercentageToBeCharged =
      this.feePercentageVoldemort - percentageAPIProvider;

    console.log(
      `Proveedor de API cobro el procentaje de ${percentageAPIProvider} voldemort configuro el fee de ${this.feePercentageVoldemort}`,
    );

    if (finalPercentageToBeCharged <= 0) {
      this.feeVoldemort = 0;
      return;
    }

    console.log(
      `Porcentaje final que se va a cobrar al cliente ${finalPercentageToBeCharged}`,
    );

    this.feeVoldemort = (this.amountBase * finalPercentageToBeCharged) / 100;

    return this;
  }

  toPrimitives(): any {
    return {
      id: this.id,
      clientId: this.clientId,
      exchangeId: this.exchangeId,
      type: this.type,
      initialPrice: this.initialPrice,
      sourceDetails: {
        assetCode: this.sourceDetails.assetCode,
        amountDebit: this.sourceDetails.amountDebit,
        amountWithCommission: this.sourceDetails.amountWithCommission,
      },
      destinationDetails: {
        assetCode: this.destinationDetails.assetCode,
        amountCredit: this.destinationDetails.amountCredit,
        price: this.destinationDetails.price,
      },
      status: this.status,
      instrument: this.instrument,
      createdAt: this.createdAt,
      completedAt: this.completedAt,
      settlementId: this.settlementId,
      amountBase: this.amountBase,
      feeVoldemort: this.feeVoldemort,
      feePercentageVoldemort: this.feePercentageVoldemort,
      numOrder: this.numOrder,
    };
  }

  private calculatePercentageChargedByAPIProvider() {
    let diff = 0;
    if (this.destinationDetails.assetCode === "USD") {
      diff = this.sourceDetails.amountDebit - this.amountBase;
    } else {
      diff = this.amountBase - this.destinationDetails.amountCredit;
    }
    return (diff / this.amountBase) * 100;
  }
}
