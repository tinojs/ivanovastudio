import React from "react";
import type { InputHTMLAttributes } from "react";
import classes from "./Input.module.css";

export interface CommonInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label?: string;
  value?: string;
  error?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const Input = ({
  label,
  error,
  value,
  defaultValue,
  className = "",
  onChange,
  ...props
}: CommonInputProps) => {
  const [localValue, setLocalValue] = React.useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e);
    }
    setLocalValue(e.target.value);
  };

  return (
    <div className={className || classes.inputWrapper}>
      {label && <label>{label}</label>}
      <input {...props} onChange={handleChange} value={localValue || ""} />
      {error && <span>{error}</span>}
    </div>
  );
};

export default Input;
