import { ExceptionResponse } from "../../Shared";
import { logger } from "../../app";
import { ClientServices } from "../services/ClientServices";
import { Client } from "../../Clients/domain/Client";
import { ClientRepository } from "../../Clients/infrastructure/persistence/ClientRepository";

export default async (req, res, next) => {
  logger.info("Validando token de acceso");

  const clientId = req.body["clientId"];
  const secretKey = req.body["secretKey"];

  if (clientId == null || secretKey == null)
    return res.status(401).send({ message: "Unauthorized" });

  try {
    const client: Client = await new ClientServices(
      ClientRepository.instance(),
    ).login({ clientId: clientId, secretKey: secretKey });
    logger.info("Cliente validado", client);
    next();
  } catch (e) {
    ExceptionResponse(e, res);
  }
};
