import css from './Preview.module.css';

export type IPreviewCellProps = {
    thumbnail: string;
    alt?: string;
    width?: number;
    height?: number;
};

export const PreviewCell = ({ thumbnail, alt, width = 48, height = 48 }: IPreviewCellProps) => {
    return (
        <div className={css.Preview}>
            <img src={thumbnail} width={width} height={height} alt={alt} />
        </div>
    );
};
