import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Pagination } from '@components/pagination';
import { usePagination } from '@components/pagination/usePagination';
import { BarLoading } from '@components/loading/bar';
import { Checkbox } from '@components/forms';
import { Button } from '@components/button/Button';
import { Refresh } from '@components/icons';
import { CirclePlus } from '@components/icons/CirclePlus';
import { useWatchSearch } from '@components/search';
import { Modal } from '@components/modal';
import { Sort, useWatchSort } from '@components/sort';
import { CreateProductForm, type CreateProductFormValues } from '@features/products/forms/create';
import { useProductList } from '../../hooks';
import { ProductCell } from './cells/product';
import { RatingCell } from './cells/rating';
import { PreviewCell } from './cells/preview';
import { PriceCell } from './cells/price';
import css from './Table.module.css';
import { ActionCell } from './cells/action';


export const TableComponent = () => {
    const limit = 6;
    const [isOpened, setOpened] = useState(false);
    const search = useWatchSearch();
    const sort = useWatchSort();
    const { page, next, prev, change } = usePagination();
    const { data, isLoading, isFetching, total, refetch } = useProductList({
        page,
        size: limit,
        search,
        sortBy: sort.sortField && sort.sortOrder ? {
            field: sort.sortField,
            order: sort.sortOrder,
        } : undefined,
    });
    const handleRefresh = () => {
        refetch();
    };
    const handleOpenCreateForm = () => {
        setOpened(prev => !prev);
    }
    const handleCreateProduct = (data: CreateProductFormValues) => {
        toast(`${data.title} product has been created!`);
        setOpened(false);
    };

    useEffect(() => {
        change(0);
    }, [search]);

    return (
        <div className={css.Table__container}>
            <Modal isOpened={isOpened} title="Добавить продукт">
                <CreateProductForm onSubmit={handleCreateProduct} onCancel={handleOpenCreateForm} />
            </Modal>

            <div className={css.Table__header}>
                <h2 className={css.Table__title}>Все позиции</h2>

                <div className={css.Table__action}>
                    <Button
                        icon={(cls) => <div className={cls}><Refresh /></div>}
                        className={css.Table__refresh}
                        onClick={handleRefresh}
                    />
                    <Button onClick={handleOpenCreateForm} view="primary" beforeIcon={(cls) => <div className={cls}><CirclePlus /></div>}>
                        Добавить
                    </Button>
                </div>
            </div>
            <div className={css.Table}>
                {(isLoading || isFetching) && <BarLoading />}

                <table className={css.Table__table}>
                    <thead>
                        <tr>
                            <th><Checkbox /></th>
                            <th colSpan={2}>
                                <Sort field="title" title="Наименование" />
                            </th>
                            <th>
                                <Sort field="brand" title="Вендор" />
                            </th>
                            <th>
                                <Sort field="sku" title="Артикул" />
                            </th>
                            <th>
                                <Sort field="rating" title="Оценка" />
                            </th>
                            <th>
                                <Sort field="price" title="Цена, ₽" />
                            </th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {data?.products.map((product) => (
                            <tr key={product.id}>
                                <td><Checkbox /></td>
                                <td className={css.Table__preview}>
                                    <PreviewCell thumbnail={product.thumbnail} alt={product.title} />
                                </td>
                                <td>
                                    <ProductCell
                                        title={product.title}
                                        category={product.category}
                                    />
                                </td>
                                <td>{product.brand}</td>
                                <td>{product.sku}</td>
                                <td>
                                    <RatingCell rating={product.rating} />
                                </td>
                                <td>
                                    <PriceCell price={product.price} />
                                </td>
                                <td>
                                    <ActionCell />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <Pagination
                    page={page}
                    change={change}
                    next={next}
                    prev={prev}
                    limit={limit}
                    total={total}
                />
            </div>
        </div>
    );
}
