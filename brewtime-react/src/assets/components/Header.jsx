import { useState, useEffect } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode');
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">BrewTime</div>
        <nav className={`nav ${menuOpen ? 'active' : ''}`} id="nav-menu">
          <ul className="nav-list">
            <li><a href="#inicio" onClick={closeMenu}>Início</a></li>
            <li><a href="#funcionalidades" onClick={closeMenu}>Funcionalidades</a></li>
            <li><a href="#depoimentos" onClick={closeMenu}>Depoimentos</a></li>
            <li><a href="#downloads" onClick={closeMenu}>Downloads</a></li>
          </ul>
        </nav>
        <a href="#downloads" className="btn-cta desktop-only">Baixar App</a>
        <button onClick={toggleTheme} className="theme-toggle" aria-label="Alternar tema">
          {darkMode ? '🌞' : '🌙'}
        </button>
        <div onClick={toggleMenu} className="menu-toggle" id="menu-toggle" aria-label="Abrir menu">
          {menuOpen ? '✖' : '☰'}
        </div>
      </div>
    </header>
  );
}
