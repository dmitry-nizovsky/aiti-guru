import { useCallback, type ChangeEvent, useRef } from 'react';
import { Search as SearchIcon } from '@components/icons';
import { debounce } from '@shared/utils/debounce';
import { useSearch } from './useSearch';
import css from './Search.module.css';

export type ISearchProps = {
    title: string
};

export const Search = ({ title }: ISearchProps) => {
    const { search, change } = useSearch();
    const ref = useRef<HTMLInputElement>(null);
    const debounceChange = useCallback(debounce<(val: string) => void>(change, 300), []);
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const val = event.target.value;

        if (ref.current) {
            ref.current.value = val;
        }

        debounceChange(val);
    };

    return (
        <div className={css.Search__container}>
            <div className={css.Search}>
                <h1 className={css.Search__title}>{title}</h1>

                <div className={css.Search__field}>
                    <div className={css.Search__icon}>
                        <SearchIcon />
                    </div>
                    <input ref={ref} className={css.Search__input} placeholder="Найти" defaultValue={search} onChange={handleChange} />
                </div>
            </div>
        </div>
    );
};
