interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  loading?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  loading,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "rounded px-6 py-2.5 text-sm font-bold transition-colors disabled:opacity-50 cursor-pointer";
  const variants: Record<string, string> = {
    primary: "bg-primary text-white hover:bg-primary-light",
    secondary: "bg-gray-100 text-primary hover:bg-gray-200",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? "Submitting..." : children}
    </button>
  );
}
