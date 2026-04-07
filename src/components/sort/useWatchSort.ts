import { useSearchParams } from 'react-router-dom';

export const useWatchSort = () => {
    const [searchParams] = useSearchParams();
    const sortField = searchParams.get('sortField') || undefined;
    const sortOrder = (searchParams.get('sortOrder') as 'asc' | 'desc') || undefined;

    return {
        sortField,
        sortOrder,
    }
};
