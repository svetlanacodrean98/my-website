function Navbar() {
  return (
    <>
      <nav className="nav">
        <a href="/" className="home">
          Home
        </a>
        <ul>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
