import type { InputHTMLAttributes } from 'react';
import React, { useEffect } from 'react';

export interface CommonInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    label?: string;
    value?: string;
    error?: string;
    defaultValue?: string;
    onChange?:(e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
}

const Input = ({
    label,
    error,
    value,
    defaultValue,
    className = '',
    onChange,
    ...props
}: CommonInputProps) => {
    const [localValue, setLocalValue] = React.useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {  
        if (onChange) {
            onChange(e);
        }
        setLocalValue(e.target.value);
    }


    useEffect(() => {
        console.log('value:', value);
        console.log('localValue:', localValue);
    }, [value,localValue]);    


    return (
        <div className={`common-input bg-red-500 ${className}`}>
            {label && <label>{label}</label>}
            <input {...props} onChange={handleChange} value={localValue || ''} className="input-element" />
            {error && <span className="input-error">{error}</span>}
        </div>
    );
};

export default Input;

