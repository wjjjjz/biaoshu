import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

const Login = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('code') // 'password' or 'code'
  const [formData, setFormData] = useState({
    phone: '',
    password: '',
    code: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleLogin = () => {
    // 简单验证后跳转到控制台
    if (formData.phone) {
      navigate('/dashboard')
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        {/* 左侧内容区 */}
        <div className="login-left">
          <div className="logo-section">
            <div className="logo-icon">☁️</div>
            <span className="logo-name">云投标书</span>
          </div>

          <div className="login-hero">
            <h1 className="hero-title">
              <span className="ai-text">AI智能标书</span>编写平台
            </h1>
            <p className="hero-subtitle">标书写的更快、更好</p>
            <p className="hero-desc">
              担忧文档智能解析，一键生成标书目录，设标文档智能生成
            </p>
          </div>

          <div className="illustration">
            <div className="ai-robot-container">
              <div className="robot-emoji">🤖</div>
              <div className="ai-label">AI</div>
              <div className="platform-base"></div>
              <div className="chart-left">📊</div>
              <div className="chart-right">📈</div>
            </div>
          </div>
        </div>

        {/* 右侧登录表单 */}
        <div className="login-right">
          <div className="login-form-card">
            <h2 className="form-title">欢迎使用云投标书</h2>

            {/* 标签切换 */}
            <div className="login-tabs">
              <button
                className={`tab-btn ${activeTab === 'code' ? 'active' : ''}`}
                onClick={() => setActiveTab('code')}
              >
                短信登录
              </button>
              <button
                className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
                onClick={() => setActiveTab('password')}
              >
                密码登录
              </button>
            </div>

            {/* 表单内容 */}
            <div className="form-content">
              <div className="form-group">
                <input
                  type="text"
                  name="phone"
                  placeholder="请输入手机号"
                  className="form-input"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              {activeTab === 'password' ? (
                <div className="form-group">
                  <input
                    type="password"
                    name="password"
                    placeholder="请输入密码"
                    className="form-input"
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                </div>
              ) : (
                <div className="form-group code-group">
                  <input
                    type="text"
                    name="code"
                    placeholder="请输入验证码"
                    className="form-input"
                    value={formData.code}
                    onChange={handleInputChange}
                  />
                  <button className="code-btn">获取验证码</button>
                </div>
              )}

              <button className="login-btn" onClick={handleLogin}>
                立即登录
              </button>

              <div className="form-footer">
                <div className="agreement-text">
                  未注册的手机号验证后自动创建账号
                </div>
              </div>

              <div className="agreement-links">
                <span>支持同意使用</span>
                <a href="#" className="link">《用户协议》</a>
                <span>及</span>
                <a href="#" className="link">《隐私协议》</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login

