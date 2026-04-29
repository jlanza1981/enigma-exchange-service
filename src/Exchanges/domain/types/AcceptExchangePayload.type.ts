export type AcceptExchangePayload = {
  side: string;
  quantity: number;
  instrument: string;
  sourceAssetCode?: string;
};
