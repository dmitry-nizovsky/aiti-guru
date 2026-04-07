import { Unknown } from '@components/unknown';
import { Dots } from '@components/icons';
import css from './Action.module.css';

export const ActionCell = () => {
    return (
        <div className={css.Action}>
            <Unknown />
            <div className={css.Action__icon}>
                <Dots />
            </div>
        </div>
    );
};
