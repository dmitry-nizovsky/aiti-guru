import { memo } from 'react';
import { SortAsc, SortDesc } from '@components/icons';
import cn from 'classnames';
import { useSort } from './useSort';
import css from './Sort.module.css';

export type ISortProps = {
    field: string
    title: string;
};

export const Sort = memo(({ field, title }: ISortProps) => {
    const { sort, change } = useSort();
    const handleClick = () => {
        change(field, sort.sortOrder === 'asc' ? 'desc' : 'asc');
    };

    return (
        <div className={css.Sort__container}>
            <div className={css.Sort__title}>
                {title}
                <button className={cn(css.Sort__btn, { [css.Sort__btn__hidden]: sort.sortField !== field })} onClick={handleClick}>
                    {sort.sortOrder === 'asc' ? <SortAsc /> : <SortDesc />}
                </button>
            </div>
        </div>
    );
});
