import { fetchWithAuthorized } from '../../auth/api/fetch';
import type { IProduct } from './types';

export type IFetchProductListParams = {
    page: number;
    size: number;
    sortBy?: {
        field: string;
        order: 'asc' | 'desc';
    };
    search?: string;
    fields?: string[];
};

export type IResponseProductList = {
    products: IProduct[];
    total: number;
    skip: number;
    limit: number;
};

export const fetchProductList = async (params: IFetchProductListParams, signal?: AbortSignal): Promise<IResponseProductList> => {
    const paramsString = new URLSearchParams({
        skip: String(params.size * params.page),
        limit: params.size.toString(),
        ...(params.sortBy ? { sortBy: params.sortBy.field, order: params.sortBy.order } : {}),
        ...(params.fields && params.fields.length > 0 ? { select: params.fields?.join(','), } : {}),
        ...(params.search ? { q: params.search } : {}),
    }).toString();
    const search = params.search ? '/search' : '';
    const response = await fetchWithAuthorized(`/dummy-api/products${search}?${paramsString}`, { signal: signal });

    if (response.status === 404) {
        throw new Error('Not found products');
    }

    if (response.status === 503) {
        throw new Error('Service unavailable');
    }

    if (!response.ok) {
        throw new Error('Request something wrong!');
    }

    return await response.json();
}
