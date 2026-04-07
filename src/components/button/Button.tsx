import type { PropsWithChildren } from 'react';
import cn from 'classnames';
import css from './Button.module.css';

export type IButtonProps = PropsWithChildren<React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>> & {
    size?: 'small' | 'medium' | 'large';
    view?: 'primary' | 'secondary' | 'default';
    beforeIcon?: (className: string) => React.ReactNode;
    icon?: (className: string) => React.ReactNode;
};

export const Button = ({ children, className, size = 'medium', view = 'default', beforeIcon, icon, ...props }: IButtonProps) => {
    const hasBeforeIcon = !!beforeIcon;
    const hasIcon = !!icon;
    const btnClassName = cn(
        className,
        css.Button,
        css[`Button__${size}`],
        css[`Button__${view}`],
        {
            [css.Button__hasBeforeIcon]: hasBeforeIcon,
            [css.Button__hasIcon]: hasIcon,
        }
    );

    return (
        <button className={btnClassName} {...props}>
            {beforeIcon?.(css.Button__before)}
            {icon?.(css.Button__icon)}
            {children}
        </button>
    );
};
