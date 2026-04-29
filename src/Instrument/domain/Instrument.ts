import { AggregateRoot } from "../../Shared/domain/AggregateRoot";
import { payloadNewInstrument } from "./types/payloadNewInstrument.type";

export class Instrument extends AggregateRoot {
  private id?: string;
  private instrument: string;
  private code: string;
  private liquidityProviderId: string;
  private paymentInstructions: string;
  private createdAt: Date;

  static newInstrument(data: payloadNewInstrument): Instrument {
    const i = new Instrument();
    i.instrument = data.instrument;
    i.code = data.code;
    i.liquidityProviderId = data.liquidityProviderId;
    i.paymentInstructions = data.paymentInstructions;
    i.createdAt = new Date();
    return i;
  }

  static fromPrimitives(id: string, data: any): Instrument {
    const i = new Instrument();
    i.instrument = data.instrument;
    i.code = data.code;
    i.liquidityProviderId = data.liquidityProviderId;
    i.paymentInstructions = data.paymentInstructions;
    i.createdAt = data.createdAt;
    return i;
  }

  getId(): string {
    return this.id;
  }

  getInstruments(): string {
    return this.instrument;
  }

  getLiquidityProviderId(): string {
    return this.liquidityProviderId;
  }

  getPaymentInstructions(): string {
    return this.paymentInstructions;
  }

  toPrimitives(): any {
    return {
      instrument: this.instrument,
      code: this.code,
      liquidityProviderId: this.liquidityProviderId,
      paymentInstructions: this.paymentInstructions,
      createdAt: this.createdAt,
    };
  }
}
