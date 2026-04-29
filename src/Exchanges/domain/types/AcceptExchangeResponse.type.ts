export type AcceptExchangeResponse = {
  id: string;
  quantity: number;
  nominal: number;
  instrument: string;
  order_type: string;
  executed_price: number;
  status: number;
  message: string;
  detail?: any;
};
