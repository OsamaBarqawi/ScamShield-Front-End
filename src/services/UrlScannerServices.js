import { post } from "./api";

export const scanUrl = (value) =>
    post("url", JSON.stringify({ url: value.trim() }), "application/json");