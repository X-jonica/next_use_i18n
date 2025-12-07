export type InputProps = {
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    className: string;
};

export default function Input({
    placeholder,
    value,
    onChange,
    className,
}: InputProps) {
    return (
        <input
            type="text"
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            className={className}
        />
    );
}
