import { fetchData } from "../api";

const PATH = 'news';

export const NewsFacade = {
    async search(request: any) {
        return fetchData(`${PATH}/published`, {
            method: "POST",
            body: JSON.stringify(request),
        });
    },

    async searchPin(request: any) {
        return fetchData(`${PATH}/pins`, {
            method: "POST",
            body: JSON.stringify(request),
        });
    },

    async searchRelated(request: any) {
        return fetchData(`${PATH}/related`, {
            method: "POST",
            body: JSON.stringify(request),
        });
    },

    async get(slug: string | number) {
        return fetchData(`${PATH}/slug/${slug}`,
            { method: "GET" }
        );
    },

    async searchCategory(request: any) {
        return fetchData(`${PATH}/category/search`, {
            method: "POST",
            body: JSON.stringify(request),
        });
    }
}