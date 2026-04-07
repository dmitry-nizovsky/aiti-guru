import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchProductList } from '../api'

export type IUseProductListOptions = {
    page?: number;
    size?: number;
    search?: string;
    sortBy?: {
        field: string;
        order: 'asc' | 'desc';
    }
}

export const useProductList = ({ page, size, search, sortBy }: IUseProductListOptions) => {
    const { status, data, error, isLoading, isPending, isFetching, refetch } = useQuery({
        placeholderData: keepPreviousData,
        queryKey: ['product-list', page, size, search, sortBy?.field, sortBy?.order],
        queryFn: async (context) => {
            return await fetchProductList({
                page: page || 0,
                size: size || 10,
                search: search || undefined,
                sortBy,
            }, context.signal);
        },
    });

    return {
        refetch,
        status,
        data,
        error,
        isLoading,
        isPending,
        isFetching,
        total: data?.total || 0,
    };
};
