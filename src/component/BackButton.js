function BackButton({ children, onClick }) {
  return (
    <button className="back" onClick={onClick}>
      {children}
    </button>
  );
}

export default BackButton;
