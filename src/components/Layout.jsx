import { Link, useLocation } from 'react-router-dom'
import './Layout.css'

const Layout = ({ children }) => {
  const location = useLocation()

  const menuItems = [
    { path: '/dashboard', icon: '🏠', label: '首页' },
    { path: '/my-bids', icon: '📄', label: '我的标书' },
    { path: '/templates', icon: '📋', label: '模板库' },
    { path: '/knowledge', icon: '📚', label: '企业知识库' },
  ]

  const bottomMenuItems = [
    { icon: '🔧', label: '操作手册' },
    { icon: '💬', label: '意见反馈' },
    { icon: '⚙️', label: '联系客服' },
  ]

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">☁️</div>
          <span className="logo-text">云投标书</span>
        </div>
        
        <nav className="nav-menu">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="bottom-menu">
          {bottomMenuItems.map((item, index) => (
            <div key={index} className="nav-item">
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </div>
          ))}
        </div>
      </aside>

      <div className="main-container">
        <header className="header">
          <div className="header-left"></div>
          <div className="header-right">
            <div className="points">
              <span className="points-icon">💎</span>
              <span>剩余98844分</span>
            </div>
            <button className="recharge-btn">去充值吧</button>
            <div className="user-info">
              <div className="avatar">👤</div>
              <span>用户7671</span>
            </div>
          </div>
        </header>

        <main className="content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout

