import { fetchData } from "../api";

const PATH = 'form';

export const InvestorFacade = {
    async create(request: any) {
        return fetchData(`${PATH}/Investor`, {
            method: "POST",
            body: JSON.stringify(request),
        });
    },
}