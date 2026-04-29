import { OrderBy } from "./OrderBy";
import { OrderType, OrderTypes } from "./OrderType";

export class Order {
  readonly orderBy: OrderBy;
  readonly orderType: OrderType;

  constructor(orderBy: OrderBy, orderTypes: OrderType) {
    this.orderBy = orderBy;
    this.orderType = orderTypes;
  }

  static fromValues(ordersBy?: string, ordersType?: string): Order {
    if (!ordersBy) {
      return Order.none();
    }

    return new Order(
      new OrderBy(ordersBy),
      OrderType.fromValue(ordersType || OrderTypes.ASC),
    );
  }

  static none(): Order {
    return new Order(new OrderBy(""), new OrderType(OrderTypes.NONE));
  }

  static desc(ordersBy: string): Order {
    return new Order(new OrderBy(ordersBy), new OrderType(OrderTypes.DESC));
  }

  static asc(ordersBy: string): Order {
    return new Order(new OrderBy(ordersBy), new OrderType(OrderTypes.ASC));
  }

  public hasOrder() {
    return !this.orderType.isNone();
  }
}
