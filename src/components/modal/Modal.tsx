import type { PropsWithChildren } from 'react';
import { createPortal } from 'react-dom';
import css from './Modal.module.css';

export type IModalProps = PropsWithChildren<{
    isOpened: boolean;
    title?: string;
}>;

export const Modal = ({ isOpened, title, children }: IModalProps) => {
    return isOpened && createPortal(
        <div className={css.Modal__cloak}>
            <div className={css.Modal}>
                {title && <div className={css.Modal__title}>{title}</div>}
                <div className={css.Modal__content}>{children}</div>
            </div>
        </div>
    , document.body);
};
