import { useSearchParams } from 'react-router-dom';

export const useWatchSearch = () => {
    const [searchParams] = useSearchParams();

    return searchParams.get('search') || undefined;
};
