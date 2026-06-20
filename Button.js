// Button
function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`primary ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
  export default Button;
  