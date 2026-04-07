import cn from 'classnames';
import css from './Bar.module.css';

export const BarLoading = () => {
    return (
        <div className={css.Bar__slider}>
            <div className={css.Bar__line} />
            <div className={cn(css.Bar__subline, css.Bar__inc)} />
            <div className={cn(css.Bar__subline, css.Bar__dec)} />
        </div>
    );
}
