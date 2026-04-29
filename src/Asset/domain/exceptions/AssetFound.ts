import { DomainException } from "../../../Shared/";

export class AssetNotFound extends DomainException {
  name = "asset_found";
  message = "The asset is registered in the system.";
}
