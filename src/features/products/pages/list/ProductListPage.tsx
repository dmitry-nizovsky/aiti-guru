import { Search } from '@components/search';
import { TableComponent } from '../../components/table';
import css from './ProductListPage.module.css';

export const ProductListPage = () => {

    return (
        <div className={css.ProductPage}>
            <Search title="Товары" />
            <TableComponent />
        </div>
    );
};

export default ProductListPage;
