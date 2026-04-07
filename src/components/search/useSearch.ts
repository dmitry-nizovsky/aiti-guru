import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useSearch = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const search = useMemo(() => {
        const pageParams = searchParams.get('search');

        return pageParams;
    }, []);
    const [currentSearch, setCurrentSearch] = useState(search || '');

    useEffect(() => {
        setSearchParams((searchParams) => {
            searchParams.set('search', currentSearch);

            return searchParams;
        });
    }, [currentSearch]);

    return {
        search: currentSearch,
        change: (text: string) => {
            setCurrentSearch(text);
        }
    };
};
