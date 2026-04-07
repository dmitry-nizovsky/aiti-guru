import { useMemo, memo } from 'react';
import cn from 'classnames';
import { ChevronLeft, ChevronRight } from '../icons';
import css from './Pagination.module.css';

export type IPaginationProps = {
    page: number;
    limit: number;
    total: number;
    change: (page: number) => void;
    next: () => void;
    prev: () => void;
    maxButtons?: number;
};

export const Pagination = memo(({ page, change, next, prev, limit, total, maxButtons = 7 }: IPaginationProps) => {
    const totalPages = Math.ceil(total / limit);
    const halfButtons = Math.floor(maxButtons / 2);
    const beforeIndex = Math.max(0, page - Math.floor(maxButtons / 2));
    const afterIndex = Math.min(totalPages, page + Math.ceil(maxButtons / 2));
    const items = useMemo(() => {
        const result = [];
        for (let i = beforeIndex; i < afterIndex; i++) {
            result.push(i);
        }
        return result;
    }, [beforeIndex, afterIndex]);

    return (
        <div className={css.Pagination}>
            <div className={css.PaginationInfo}>
                Показано <span className={css.PaginationInfo__count}>{(page * limit) + 1} - {Math.min((page + 1) * limit, total)}</span> из <span className={css.PaginationInfo__count}>{total}</span>
            </div>
            <nav className={css.PaginationNav}>
                <a className={cn(css.PaginationNav__prev, { [css.PaginationNav__disabled]: page <= 0 })} onClick={prev}>
                    <ChevronLeft />
                </a>

                { page > halfButtons && <span className={css.PaginationNav__ellipsis}>...</span> }

                {items.map((item) => {
                    return (
                        <a key={item} className={cn(css.PaginationNav__button, { [css.PaginationNav__button_active]: page === item })} onClick={() => change(item)}>
                            {item + 1}
                        </a>
                    );
                })}

                { page < totalPages - halfButtons && <span className={css.PaginationNav__ellipsis}>...</span> }

                <a className={cn(css.PaginationNav__next, { [css.PaginationNav__disabled]: page >= totalPages - 1 })} onClick={next}>
                    <ChevronRight />
                </a>
            </nav>
        </div>
    );
});
