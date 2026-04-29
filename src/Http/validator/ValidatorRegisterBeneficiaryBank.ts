import { Validator } from "node-input-validator";
import { HttpStatus } from "../../Shared";

export default async (req, res, next) => {
  const payload = req.body;
  let customMessages: any = {};

  const rule = {
    accountId: "required",
    profileType: "required|in:INDIVIDUAL,CORPORATION",
    informationOwner: "required|object",
    "informationOwner.name": "required|maxLength:80",
    "informationOwner.address": "required|object",
    "informationOwner.address.streetOne": "required|maxLength:35",
    "informationOwner.address.postalCode": "required",
    "informationOwner.address.region": "required",
    "informationOwner.address.city": "required",
    "informationOwner.address.country": "required|maxLength:2",
    informationBank: "required|object",
    "informationBank.typeBeneficiaryBankWithdrawal":
      "required|in:DOMESTIC,INTERNATIONAL",
    "informationBank.bankName": "required|maxLength:80",
    "informationBank.address": "required|object",
    "informationBank.address.streetOne": "required|maxLength:35",
    "informationBank.address.postalCode": "required",
    "informationBank.address.region": "required",
    "informationBank.address.city": "required",
    "informationBank.address.country": "required",
  };

  if (
    payload.informationBank.typeBeneficiaryBankWithdrawal === "INTERNATIONAL" &&
    payload.informationBank.address.country !== "MX"
  ) {
    rule["informationBank.iban"] =
      "requiredWithout:informationBank.accountNumber";
    rule["informationBank.accountNumber"] =
      "requiredWithout:informationBank.iban";
    rule["informationBank.swiftCode"] = "required";
  }
  if (
    payload.informationBank.typeBeneficiaryBankWithdrawal === "INTERNATIONAL" &&
    payload.informationBank.address.country === "MX"
  ) {
    rule["informationBank.accountNumber"] =
      "required|minLength:18|maxLength:18";
    rule["informationBank.swiftCode"] = "required";
    customMessages = {
      "informationBank.accountNumber.minLength|informationBank.accountNumber.maxLength":
        "add your CLABE number in the Account Number field, which must have 18 characters.",
    };
  }

  if (payload.informationBank.typeBeneficiaryBankWithdrawal === "DOMESTIC") {
    rule["informationBank.accountNumber"] = "required";
    rule["informationBank.routingNumber"] = "required";
  }
  const v = new Validator(payload, rule, customMessages);

  const matched = await v.check();

  if (!matched) {
    return res.status(HttpStatus.UNPROCESSABLE_ENTITY).send(v.errors);
  }

  next();
};
