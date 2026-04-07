import React, { useId, useState, type MouseEvent} from 'react';
import cn from 'classnames';
import { type UseFormRegisterReturn } from 'react-hook-form';
import { Cross, Eye, EyeOff } from '@components/icons';
import css from './Input.module.css';

export type IInputProps<T extends string> = {
    className?: string;
    label?: string
    type?: HTMLInputElement['type'];
    error?: string;
    isDirty?: boolean;
    onClear?: () => void;
    icon?: (className: string) => React.ReactNode;
} & UseFormRegisterReturn<T>;

export const Input = <T extends string, >({error, label, className, isDirty, onClear, type, icon, ...props}: IInputProps<T>) => {
    const id = useId();
    const [currentType, setCurrentType] = useState(type);
    const isEyes = type === 'password';
    const isEyeOff = currentType === 'password';
    const isBeforeIcon = !!icon;
    const fieldClassName = cn(
        css.Input__field,
        {
            [css.Input__field__error]: error,
            [css.Input__field__withAfterIcon]: isDirty,
            [css.Input__field__withBeforeIcon]: isBeforeIcon
        }
    );
    const handleToggleVisible = (event: MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();

        setCurrentType(prev => prev === 'password' ? 'text' : 'password');
    }

    return (
        <div className={cn(css.Input, className)}>
            {label &&<label className={css.Input__label} htmlFor={id}>{label}</label>}
            <div className={css.Input__wrapper}>
                { isBeforeIcon && icon?.(css.Input__beforeIcon) }
                <input id={id} className={fieldClassName} {...props} type={currentType} />
                {onClear && !isEyes && isDirty && (
                    <button onClick={onClear} className={css.Input__clear}>
                        <Cross />
                    </button>
                )}
                {isEyes && (
                    <button onClick={handleToggleVisible} className={cn(css.Input__eyes, {[css.Input__eyes__off]: isEyeOff })}>
                        { isEyeOff ? <EyeOff /> : <Eye />}
                    </button>
                )}
            </div>
            {error && <span className={css.Input__error}>{error}</span>}
        </div>
    );
}
