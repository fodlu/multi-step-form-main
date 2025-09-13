function Header({ head, info }) {
  return (
    <div>
      <p className="heading">{head}</p>
      <span>{info}</span>
    </div>
  );
}

export default Header;
