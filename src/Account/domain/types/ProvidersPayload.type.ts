import { ProviderTypes } from "../../../Providers/domain/types/ProviderTypes.enum";

export type ProvidersPayload = {
  nameProviders: string;
  type: ProviderTypes;
};
