import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useSort = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const sortField = searchParams.get('sortField') || undefined;
    const sortOrder = searchParams.get('sortOrder') || undefined;
    const [currentSort, setCurrentSort] = useState({ sortField, sortOrder });

    useEffect(() => {
        setSearchParams((searchParams) => {
            searchParams.set('sortField', currentSort.sortField || '');
            searchParams.set('sortOrder', currentSort.sortOrder || '');

            return searchParams;
        });
    }, [currentSort]);

    return {
        sort: {
            sortField,
            sortOrder,
        },
        change: (field: string, sort: 'asc' | 'desc') => {
            setCurrentSort({
                sortField: field,
                sortOrder: sort,
            });
        }
    };
};
