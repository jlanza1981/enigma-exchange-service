import { AggregateRoot } from "../../Shared/domain/AggregateRoot";

export class FeeSwap extends AggregateRoot {
  private id?: string;
  private swapBuy: number;
  private swapSell: number;

  static fromPrimitives(data: any): FeeSwap {
    const f = new FeeSwap();
    f.swapBuy = data.swapBuy;
    f.swapSell = data.swapSell;
    f.id = data.id;

    return f;
  }

  getId(): string {
    return this.id;
  }

  getFeeForBuy() {
    return this.swapBuy;
  }

  getFeeForSell() {
    return this.swapSell;
  }

  toPrimitives(): any {
    return {
      swapBuy: this.swapBuy,
      swapSell: this.swapSell,
    };
  }
}
