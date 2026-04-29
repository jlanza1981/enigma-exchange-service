import { FastifyInstance } from "fastify";
import { InstrumentController } from "../controller/instrument/InstrumentController";
import { payloadNewInstrument } from "../../Instrument/domain/types/payloadNewInstrument.type";

const instrumentRoute = async (fastify: FastifyInstance) => {
  fastify.post("/create", {}, async (req, res) => {
    return await InstrumentController.create(
      req.body as payloadNewInstrument,
      res,
    );
  });
};

export default instrumentRoute;
