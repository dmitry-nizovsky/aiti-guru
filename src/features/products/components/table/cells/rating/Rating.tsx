import cn from 'classnames';
import css from './Rating.module.css';

export type IRatingCellProps = {
    rating: number;
    raingLow?: number;
    ratingMax?: number;
};

export const RatingCell = ({ rating, raingLow = 3.5, ratingMax = 5 }: IRatingCellProps) => {
    return (
        <div className={css.Rating}>
            <span className={cn({[css.Rating__low]: rating <= raingLow})}>{rating}</span>/{ratingMax}
        </div>
    );
};
