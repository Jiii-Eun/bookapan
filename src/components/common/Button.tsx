type ButtonProps = {
  children?: React.ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
};

export default function Button({
  children,
  type = "button",
  onClick,
  className,
  disabled,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`basic-button ${className}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
