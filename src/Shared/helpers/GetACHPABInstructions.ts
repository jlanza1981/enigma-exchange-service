import { v4 } from "uuid";

export default (clientId: string) => {
  // todo where to get it?
  return {
    id: v4(),
    label: process.env.PANAMA_LABEL,
    accountDestinationNumber: process.env.PANAMA_ACCOUNT,
    holderEmail: process.env.PANAMA_EMAIL,
    holderId: process.env.PANAMA_HOLDER_ID,
    holderName: process.env.PANAMA_HOLDER_NAME,
    bankName: process.env.PANAMA_BANK_NAME,
    productType: process.env.PANAMA_PRODUCT_TYPE,
    concept: clientId,
  };
};
