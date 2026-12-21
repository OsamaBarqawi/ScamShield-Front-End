import { post } from "./api";

    export const scanUrl = (value) => {
        const trimmed = value.trim();

        const url = /^https?:\/\//i.test(trimmed)
            ? trimmed
            : `https://${trimmed}`;

        return post("url", JSON.stringify({ url }), "application/json");
    };
