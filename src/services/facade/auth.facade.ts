import { fetchData } from "../api";

const PATH = 'auth';

export const AuthFacade = {
    async create(request: any) {
        return fetchData(`${PATH}/experience`, {
            method: "POST",
            body: JSON.stringify(request),
        });
    },
}