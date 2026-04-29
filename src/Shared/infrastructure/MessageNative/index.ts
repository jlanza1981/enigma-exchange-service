import { EventEmitter } from "events";
import { MessageBus } from "../../domain/interfaces/MessageBus";

export class NativeEventBus implements MessageBus {
  private static _instance: NativeEventBus;
  private messageEmitter: EventEmitter;

  constructor() {
    this.messageEmitter = new EventEmitter();
  }

  static instance(): NativeEventBus {
    if (!NativeEventBus._instance) {
      NativeEventBus._instance = new NativeEventBus();
    }
    return NativeEventBus._instance;
  }

  subscribe(subscriptionName: string, callback: Function): void {
    this.messageEmitter.on(subscriptionName, (data: any) => {
      callback(JSON.parse(data));
    });
  }

  async transmissionMessage(payload: string, topic: string): Promise<void> {
    this.messageEmitter.emit(topic, payload);
  }
}
