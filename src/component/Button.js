function Button({ children, onClick }) {
  return (
    <button className="forward" onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
