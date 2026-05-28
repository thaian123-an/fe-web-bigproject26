import { Link, useNavigate } from "react-router-dom";
import { authStore } from "../../stores/AuthStore";

export function AppHeader() {
  const navigate = useNavigate();

  const handleLogout = () => {
    authStore.logout();
    navigate("/login");
  };

  return (
    <header className="app-header">
      <Link to="/home" className="brand">
        <div className="brand-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 12h3.2l2-4.6 3.3 9.2 2.2-5.2H20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <span>Cardly</span>
      </Link>

      <nav className="header-nav">
        <Link to="/home">Contacts</Link>
        <Link to="/upload">Upload Card</Link>

        <div className="user-avatar">
          <span>PA</span>
          <i />
        </div>

        <button className="header-logout-btn" type="button" onClick={handleLogout}>
          Logout
        </button>
      </nav>
    </header>
  );
}