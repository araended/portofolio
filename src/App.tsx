import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';

// Import Halaman dari Folder Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useLocalStorage<boolean>('darkMode', false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <BrowserRouter>
      <header>
        <div className="container">
          <div className="logo" data-text="ARA">ARA</div>
          <nav>
            <ul>
              <li><Link to="/">/ Home</Link></li>
              <li><Link to="/about">/ About</Link></li>
              <li><Link to="/projects">/ Projects</Link></li>
              <li className="toggle-wrapper">
                <button
                  id="theme-toggle"
                  className="theme-switch"
                  onClick={toggleTheme}
                  aria-label="Toggle Theme"
                  type="button"
                >
                  <div className="slider">
                    <img
                      src={isDarkMode ? "src/assets/dark-icon.png" : "src/assets/light-icon.png"}
                      alt="mode toggle icon"
                    />
                  </div>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
      </main>

      <footer id="footer">
        <div className="container" style={{ border: 'none', paddingTop: '4rem', paddingBottom: '4rem' }}>
          <span className="sec-label" style={{ textAlign: 'center' }}>// ESTABLISH_CONNECTION</span>
          <div className="footer-links" style={{ marginTop: '2rem' }}>
            <a href="https://github.com/araended" target="_blank" rel="noreferrer" className="btn-link">
              <img src="src/assets/github-icon.png" alt="GitHub" /> GitHub
            </a>
            <a href="mailto:arrsyakira@gmail.com" className="btn-link" style={{ background: 'var(--accent-color)', color: '#fff' }}>
              <img src="src/assets/email-icon.png" alt="Email" style={{ filter: 'invert(1)' }} /> Email
            </a>
          </div>
        </div>
      </footer>
    </BrowserRouter>
  );
}