function Header({ totalBooks }) {
  return (
    <header className="header">
      <h1>📚 Online Library Portal</h1>
      <p>{totalBooks} books in collection</p>
    </header>
  );
}

export default Header;
