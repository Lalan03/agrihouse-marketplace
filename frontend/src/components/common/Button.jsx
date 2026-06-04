const Button = ({
  children,
  type = "button",
  variant = "primary",
  fullWidth = false,
  disabled = false,
  onClick,
}) => {
  const styles = {
    primary:
      "bg-green-600 hover:bg-green-700 text-white",
    secondary:
      "bg-white border border-green-600 text-green-600 hover:bg-green-50",
    danger:
      "bg-red-500 hover:bg-red-600 text-white",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        px-6 py-3 rounded-xl font-medium transition
        ${styles[variant]}
        ${fullWidth ? "w-full" : ""}
        ${
          disabled
            ? "opacity-60 cursor-not-allowed"
            : ""
        }
      `}
    >
      {children}
    </button>
  );
};

export default Button;