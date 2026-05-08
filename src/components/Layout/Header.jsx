import { useState } from 'react';
import { Search, Bell, User, LogOut, LogIn } from 'lucide-react';
import logo from '../../assets/logo.png';
import { useAuth } from '../../context/AuthContext';
import { logSearch } from '../../services/firebase';
import './Header.css';

const Header = () => {
  const { user, loginWithGoogle, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      logSearch(searchQuery);
      alert(`Searching for: ${searchQuery} (Logged to Analytics)`);
      setSearchQuery('');
    }
  };

  return (
    <header className="planor-header">
      <div className="header-wrapper glass-panel">
        <div className="logo-section">
          <div className="logo-img-container">
            <img src={logo} alt="Planor Logo" className="logo-img" />
          </div>
          <h1 className="logo-text">Planor</h1>
        </div>

        <div className="nav-section">
          <div className="search-bar glass-panel">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Where to next?" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
            />
          </div>
        </div>

        <div className="actions-section">
          <button className="icon-btn" aria-label="Notifications">
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>
          
          {user ? (
            <div className="user-profile">
              <button className="profile-trigger" aria-label="User Profile">
                <img src={user.photoURL} alt={user.displayName} className="avatar-img" />
                <span className="user-name">{user.displayName.split(' ')[0]}</span>
              </button>
              <button className="logout-btn icon-btn" onClick={logout} title="Logout">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button className="login-btn-header" onClick={loginWithGoogle}>
              <LogIn size={18} />
              <span>Login</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
