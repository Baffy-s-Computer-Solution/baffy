import { useState } from "react";
import { ArrowUpRight, Mail, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Training", href: "/training-consultancy" },
  { label: "Cybersecurity", href: "/cybersecurity" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
];

const themeStorageKey = "bcs-theme";

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  function toggleTheme() {
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    setIsDark(nextTheme === "dark");

    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== "SecurityError") {
        throw error;
      }
    }
  }

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link aria-label="Baffy's Computer Solutions home" className="brand" to="/" onClick={closeMenu}>
          <img className="brand-mark" src="/bcs.jpg" alt="" />
          <span className="brand-copy">
            <strong>Baffy&apos;s</strong>
            <span>Computer Solutions</span>
          </span>
        </Link>

        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          aria-label="Main navigation"
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          {navigation.map((item) => (
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}
              end={item.href === "/"}
              key={item.href}
              onClick={closeMenu}
              to={item.href}
            >
              {item.label}
            </NavLink>
          ))}
          <button
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            aria-pressed={isDark}
            className="theme-toggle inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-brand dark:bg-navy"
            onClick={toggleTheme}
            type="button"
          >
            {isDark ? <Sun aria-hidden="true" size={15} /> : <Moon aria-hidden="true" size={15} />}
            <span>{isDark ? "Light" : "Dark"}</span>
          </button>
          <Link className="button button-small button-primary nav-cta" onClick={closeMenu} to="/contact">
            Let&apos;s talk <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </nav>
      </div>
      {location.pathname !== "/" && <div className="header-rule" />}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link aria-label="Baffy's Computer Solutions home" className="brand brand-footer" to="/">
            <img className="brand-mark" src="/bcs.jpg" alt="" />
            <span className="brand-copy">
              <strong>Baffy&apos;s</strong>
              <span>Computer Solutions</span>
            </span>
          </Link>
          <p>Empowering people. Transforming businesses. Building digital futures.</p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <Link to="/about">About BCS</Link>
          <Link to="/solutions">Digital solutions</Link>
          <Link to="/solutions/hr-workforce-management">HR & workforce systems</Link>
          <Link to="/training-consultancy">Training & consultancy</Link>
          <Link to="/cybersecurity">Cybersecurity</Link>
        </div>
        <div className="footer-column">
          <h2>More</h2>
          <Link to="/it-support">IT support</Link>
          <Link to="/industries">Who we serve</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/insights">Insights</Link>
        </div>
        <div className="footer-contact">
          <span className="eyebrow eyebrow-light">Have a challenge in mind?</span>
          <h2>Let&apos;s find a practical way forward.</h2>
          <Link className="button button-light" to="/contact">
            Start a conversation <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <div className="footer-direct-contact">
            <a href="mailto:baffy.bcs@gmail.com"><Mail aria-hidden="true" size={14} />baffy.bcs@gmail.com</a>
            <a href="tel:+26663210786"><Phone aria-hidden="true" size={14} />+266 6321 0786</a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Baffy&apos;s Computer Solutions</span>
        <div>
          <Link to="/privacy-policy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
        <span className="footer-location">Lesotho · Serving people and organisations</span>
      </div>
    </footer>
  );
}

export default function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
