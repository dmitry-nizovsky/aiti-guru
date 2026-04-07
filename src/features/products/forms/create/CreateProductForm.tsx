import { type MouseEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@components/forms';
import { Button } from '@components/button';
import { createProductSchema, type CreateProductFormValues } from './schema';
import css from './CreateProductForm.module.css';

export type ICreateProductFormComponentProps = {
    error?: string;
    onSubmit: (data: CreateProductFormValues) => void;
    onCancel: () => void;
};

export const CreateProductForm = ({ onSubmit, onCancel, error }: ICreateProductFormComponentProps) => {
    const {
        register,
        handleSubmit,
        formState,
    } = useForm<CreateProductFormValues>({
        resolver: zodResolver(createProductSchema),
    });
    const { errors } = formState;
    const handleCancel = (event: MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        onCancel();
    };

    return (
        <form className={css.CreateProduct__form} onSubmit={handleSubmit(onSubmit)}>
            <Input
                {...register('title')}
                label="Наименование"
                error={errors['title']?.message}
            />
            <Input
                {...register('brand')}
                label="Вендор"
                error={errors['brand']?.message}
            />
            <Input
                {...register('sku')}
                label="Артикул"
                error={errors['sku']?.message}
            />
            <Input
                {...register('price', { valueAsNumber: true })}
                label="Цена"
                error={errors['price']?.message}
            />

            {error && <div className={css.CreateProduct__error}>{error}</div>}

            <div className={css.CreateProduct__action}>
                <Button type="submit" size="medium" view="primary">Добавить</Button>
                <Button onClick={handleCancel} size="medium">Отменить</Button>
            </div>
        </form>
    );
};
