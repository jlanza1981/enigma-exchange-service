import { decryptData } from "../../Shared/helpers/JWE.decryp";
import { AssetsFiat } from "../../Exchanges/domain/enums/AssetsFiat.enum";
import { ExceptionResponse } from "../../Shared";
import { ClientServices } from "../services/ClientServices";
import { OperationType } from "../../Exchanges/domain/enums/OperationType.enum";
import { ClientRepository } from "../../Clients/infrastructure/persistence/ClientRepository";

export default async (req, res) => {
  const token = req.headers["authorization"];
  const AssetCode = req.body["sourceAssetCode"];
  const tokenEncrypt = token && token.split(" ")[1];

  if (!token) {
    return res
      .status(401)
      .send({ message: "Access denied. Token not provided." });
  }

  try {
    const { clientId, secretKey } = await decryptData(
      tokenEncrypt,
      process.env.TOKEN_PRIVATE_VOLDEMORT,
    );

    const client = await new ClientServices(
      ClientRepository.instance(),
    ).findClienteByCredentials({ clientId: clientId, secretKey: secretKey });

    req.body["clientId"] = client.getClientId();
    req.body["side"] =
      AssetCode == AssetsFiat.USD ? OperationType.BUY : OperationType.SELL;
  } catch (e) {
    ExceptionResponse(e, res);
  }
};
