import { Validator } from "node-input-validator";
import { HttpStatus } from "../../Shared";

export default async (req, res, next) => {
  const payload = req.body;
  const rule = {
    accountId: "required",
    informationOwner: "required|object",
    "informationOwner.name": "required",
    "informationOwner.country": "required",
    informationWallet: "required|object",
    "informationWallet.address": "required",
    "informationWallet.assetId": "required",
    "informationWallet.relationshipConsumer": "required",
    "informationWallet.originWallet": "required|in:INSTITUTION,OTHER,UNKNOWN",
    "informationWallet.institutionName":
      "requiredIf:informationWallet.originWallet,INSTITUTION",
    "informationWallet.institutionAddress.streetOne":
      "requiredIf:informationWallet.originWallet,INSTITUTION",
    "informationWallet.institutionAddress.postalCode":
      "requiredIf:informationWallet.originWallet,INSTITUTION",
    "informationWallet.institutionAddress.city":
      "requiredIf:informationWallet.originWallet,INSTITUTION",
    "informationWallet.institutionAddress.region":
      "requiredIf:informationWallet.originWallet,INSTITUTION",
    "informationWallet.institutionAddress.country":
      "requiredIf:informationWallet.originWallet,INSTITUTION",
  };

  const v = new Validator(payload, rule);

  const matched = await v.check();

  if (!matched) {
    return res.status(HttpStatus.UNPROCESSABLE_ENTITY).send(v.errors);
  }

  next();
};
