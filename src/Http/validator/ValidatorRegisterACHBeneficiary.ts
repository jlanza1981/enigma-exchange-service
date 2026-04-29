import { Validator } from "node-input-validator";
import { HttpStatus } from "../../Shared";

export default async (req, res, next) => {
  const payload = req.body;
  const rule = {
    clientId: "required",
    holderEmail: "required",
    accountDestinationNumber: "required",
    bankName: "required",
    productType: "required",
    holderId: "required",
    holderName: "required",
  };

  const v = new Validator(payload, rule);

  const matched = await v.check();

  if (!matched) {
    console.log("error on validation v.errors", JSON.stringify(v.errors));
    return res.status(HttpStatus.UNPROCESSABLE_ENTITY).send(v.errors);
  }

  next();
};
