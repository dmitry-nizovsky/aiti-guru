import css from './Price.module.css';

export type IPriceCellProps = {
    price: number;
};

export const PriceCell = ({ price: rawPrice }: IPriceCellProps) => {
    const [price, tail] = rawPrice.toString().split('.');

    return (
        <div className={css.Price}>
            {price}<span className={css.Price__tail}>,{tail || '00'}</span>
        </div>
    );
};
