import { order } from "../domain/order.js";
import { save } from "../db/store.js";
export const getOrder = () => save() ?? order;
