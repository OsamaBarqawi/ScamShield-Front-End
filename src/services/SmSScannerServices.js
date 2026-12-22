import { post } from "./api";

export const scanSms = (message) =>
    post("sms", JSON.stringify({ message }), "application/json");