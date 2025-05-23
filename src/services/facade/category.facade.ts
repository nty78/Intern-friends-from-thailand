import { fetchData } from "../api";

const PATH = 'article/category';

export const CategoryFacade = {
    async search(request: any) {
        return fetchData(`${PATH}/search`, {
            method: "POST",
            body: JSON.stringify(request),
        });
    },
}