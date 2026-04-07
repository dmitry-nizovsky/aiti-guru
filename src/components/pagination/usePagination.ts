import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export const usePagination = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = useMemo(() => {
        const pageParams = searchParams.get('page') ? parseInt(searchParams.get('page') as string, 10) : 0;

        return pageParams;
    }, []);
    const [currentPage, setCurrentPage] = useState(page);

    const next = () => {
        setCurrentPage((prev) => prev + 1);
    };
    const prev = () => {
        setCurrentPage((prev) => Math.max(prev - 1, 0));
    };
    const change = (page: number) => {
        setCurrentPage(Math.max(0, page));
    };

    useEffect(() => {
        setSearchParams((searchParams) => {
            searchParams.set('page', String(currentPage || 0));

            return searchParams;
        });
    }, [currentPage]);

    return {
        next,
        prev,
        change,
        page: currentPage,
    };
};
