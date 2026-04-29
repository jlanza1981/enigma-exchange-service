export type InstructionDepositCrypto = {
  id?: string;
  accountId?: string;
  counterpartyId: string;
  label: string;
  qr?: string;
  addressTrc: string;
  addressErc: string;
};
