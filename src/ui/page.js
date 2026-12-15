import { save } from "../db/store.js";
import { getOrder } from "../api/client.js";
console.log(getOrder(), save());
