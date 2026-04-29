import { ExceptionResponse, HttpStatus } from "../../../Shared";
import { NativeEventBus } from "../../../Shared/infrastructure/MessageNative";
import { QueueTopic } from "../../../Exchanges/domain/enums/QueueTopic.enum";

export class NotificationsController {
  static async processDeposit(deposit, res) {
    try {
      NativeEventBus.instance().transmissionMessage(
        JSON.stringify({ deposit: deposit }),
        QueueTopic.TOPIC_CREATE_NOTYFY_DEPOSIT,
      );
      res.status(HttpStatus.OK).send({ message: "ok" });
    } catch (e) {
      ExceptionResponse(e, res);
    }
  }
}
