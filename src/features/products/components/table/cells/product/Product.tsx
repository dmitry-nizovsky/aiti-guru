import css from './Product.module.css';

export type IProductCellProps = {
    title: string;
    category: string;
};

export const ProductCell = ({ title, category }: IProductCellProps) => {
    return (
        <div className={css.Product}>
            <div className={css.Product__title}>{title}</div>
            <div className={css.Product__category}>{category}</div>
        </div>
    );
};
