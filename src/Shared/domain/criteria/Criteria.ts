import { Order } from "./Order";
import { Filters } from "./Filters";

export class Criteria {
  readonly filters: Filters;
  readonly order: Order;
  readonly limit?: number;
  readonly offset?: number;
  readonly curretPage?: number;

  constructor(filters: Filters, order: Order, limit?: number, offset?: number) {
    this.filters = filters;
    this.order = order;
    this.limit = limit;
    this.offset = offset !== undefined ? (offset - 1) * limit : undefined;
    this.curretPage = offset;
  }

  public hasFilters(): boolean {
    return this.filters.filters.length > 0;
  }
}
