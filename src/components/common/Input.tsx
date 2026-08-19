type InputProps = {
  type: string;
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label: string;
  className?: string;
};

export default function Input({
  type,
  id,
  name,
  value,
  onChange,
  label,
  className,
}: InputProps) {
  return (
    <>
      <div className={`input-container ${className}`}>
        <input
          type={type}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={label}
        />
      </div>
    </>
  );
}
