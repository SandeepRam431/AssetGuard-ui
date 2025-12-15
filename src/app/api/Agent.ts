import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { Asset } from '../models/asset';

// Base URL matches your running .NET API
axios.defaults.baseURL = 'https://localhost:55634/api'; // Check your port!//https://localhost:55634/api/Assets

const responseBody = <T>(response: AxiosResponse<T>) => response.data;

const requests = {
    get: <T>(url: string) => axios.get<T>(url).then(responseBody),
    post: <T>(url: string, body: object) => axios.post<T>(url, body).then(responseBody),
    put: <T>(url: string, body: object) => axios.put<T>(url, body).then(responseBody),
    del: <T>(url: string) => axios.delete<T>(url).then(responseBody),
};


const Assets = {
    list:()=> requests.get<Asset[]>('/assets'),
    create: (asset: object) => requests.post<Asset>('/assets', asset),
    // We will add list, update, delete here later
};

const agent = {
    Assets
};

export default agent;