import { post } from "./api";

export const scanEmail = (file) => post("email", file, "message/rfc822");