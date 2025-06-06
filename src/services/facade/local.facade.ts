import { fetchData } from "../api";

const PATH = 'form';

export const LocalGuideFacade = {
    async create(request: any) {
        return fetchData(`${PATH}/local-guide`, {
            method: "POST",
            body: JSON.stringify(request),
        });
    },
}