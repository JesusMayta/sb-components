import './MyLabel.css';

interface Props {
    /** 
     * Text to display 
     */
    label: string;

    /**
     * Size of the label
     */
    size?: 'normal' | 'h1' | 'h2' | 'h3';

    /**
     * Capitalize all letters
     */
    allCaps?: boolean;

    /**
     * Label color
     */
    color?: 'text-primary' | 'text-secondary' | 'text-tertiary';

    /**
     * Font color
     */
    fontColor?: string;
};

export const MyLabel = (props: Props) => {

    const {
        label,
        size = 'normal',
        allCaps = true,
        color,
        fontColor = 'red'
    } = props;

    return (
        <span
            className={`${size} ${color} label`}
            style={{
                color: fontColor
            }}
        >
            {allCaps ? label.toUpperCase() : label}
        </span>
    );
};
