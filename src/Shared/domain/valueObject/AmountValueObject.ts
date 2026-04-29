import { ValueObject } from "./ValueObject";
import { InvalidArgumentError } from "../exceptions/InvalidArgumentError";

export class amountValueObject extends ValueObject<number> {
  constructor(readonly value: any) {
    super(value);
    this.ensureValueIsPositive();
  }

  static create(value: number): amountValueObject {
    return new amountValueObject(value);
  }

  getValue(): number {
    return Number(this.value);
  }

  private ensureValueIsPositive(): void {
    if (this.value <= 0) {
      throw new InvalidArgumentError("Amount must be positive");
    }
  }
}
