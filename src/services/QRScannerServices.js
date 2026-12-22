import { post } from "./api";

export const scanQr = (file) =>
    post("qr", file, file.type || "application/octet-stream");