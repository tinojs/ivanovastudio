import { useState, type ReactNode, type ReactElement } from "react";

interface DropdownProps {
  trigger: ReactElement;
  children: ReactNode;
  disabled?: boolean;
}

const Dropdown = ({ trigger, children, disabled = false }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen((prev) => !prev);
    }
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <div
        onClick={handleToggle}
        style={{ cursor: disabled ? "not-allowed" : "pointer" }}
      >
        {trigger}
      </div>

      {isOpen && !disabled && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            background: "white",
            border: "1px solid #ccc",
            zIndex: 1000,
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
