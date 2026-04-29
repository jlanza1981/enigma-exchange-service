import { v4 } from "uuid";

export class IdentifyEntityAdapter {
  static get(): string {
    return v4();
  }
}
