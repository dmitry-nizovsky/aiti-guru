import { type UseFormRegisterReturn } from 'react-hook-form';
import { useId, useRef } from 'react';
import cn from 'classnames';
import css from './Checkbox.module.css';

export type ICheckboxProps<T extends string> = {
    className?: string;
    label?: string
    error?: string;
} & Partial<UseFormRegisterReturn<T>>;

export const Checkbox = <T extends string, >({error, label, className, ref, ...props}: ICheckboxProps<T>) => {
    const id = useId();
    const innerRef = useRef<HTMLInputElement>(null);
    const setRef = (el: HTMLInputElement) => {
        innerRef.current = el;
        ref?.(el);
    }
    const handleCheck = () => {
        innerRef.current?.click();
    }

    return (
        <div className={cn(css.Checkbox, className)}>
            <input id={id} className={css.Checkbox__field} ref={setRef} {...props} type="checkbox" />
            <div onClick={handleCheck} className={css.Checkbox__checkmark} />
            {label &&<label className={css.Checkbox__label} htmlFor={id}>{label}</label>}
        </div>
    );
}
