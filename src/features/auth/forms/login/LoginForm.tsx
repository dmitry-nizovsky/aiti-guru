import { memo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { Input, Checkbox } from '@components/forms';
import { Logo, Person, Lock } from '@components/icons';
import { Button } from '@components/button';
import { loginSchema, type LoginFormValues } from './schema';
import css from './LoginForm.module.css';

export type ILoginFormComponentProps = {
    error?: string;
    onSubmit: (data: LoginFormValues) => void;
};

export const LoginFormComponent = memo(({
    onSubmit,
    error,
}: ILoginFormComponentProps) => {
    const {
        register,
        handleSubmit,
        formState,
        getFieldState,
        resetField,
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            remember: false,
        },
    });
    const { errors } = formState;
    const { isDirty } = getFieldState('username', formState);
    const handleResetUsername = () => {
        resetField('username');
    };

    return (
        <div className={css.LoginForm__container}>
            <div className={css.LoginForm__wrapper}>
                <div className={css.LoginForm__border}>
                    <form className={css.LoginForm} onSubmit={handleSubmit(onSubmit)}>
                        <div className={css.LoginForm__logo}>
                            <Logo />
                        </div>

                        <div className={css.LoginForm__info}>
                            <h1 className={css.LoginForm__title}>Добро пожаловать!</h1>
                            <p className={css.LoginForm__subtitle}>Пожалуйста, авторизируйтесь</p>
                        </div>

                        <Input
                            className={css.LoginForm__input}
                            {...register('username')}
                            label="Логин"
                            error={errors['username']?.message}
                            isDirty={isDirty}
                            onClear={handleResetUsername}
                            icon={(cls) => <div className={cls}><Person /></div>}
                        />
                        <Input
                            className={css.LoginForm__input}
                            {...register('password')}
                            label="Пароль"
                            type="password"
                            error={errors['password']?.message}
                            icon={(cls) => <div className={cls}><Lock /></div>}
                        />

                        <Checkbox
                            className={css.LoginForm__checkbox}
                            {...register('remember')}
                            label="Запомнить данные"
                        />

                        {error && <div className={css.LoginForm__error}>{error}</div>}

                        <Button className={css.LoginForm__submit} type="submit" size="large" view="primary">Войти</Button>

                        <div className={css.LoginForm__divider}>
                            или
                        </div>

                        <div className={css.LoginForm__createAccount}>
                            Нет аккаунта? <a className={css.LoginForm__createLink} href="#blank">Создать</a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
});
