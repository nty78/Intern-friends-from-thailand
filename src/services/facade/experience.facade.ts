import { fetchData } from "../api";

const PATH = 'form';

export const experinceFacade = {
    async create(request: any) {
        return fetchData(`${PATH}/experince`, {
            method: "POST",
            body: JSON.stringify(request),
        });
    },
}