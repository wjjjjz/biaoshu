import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './LandingPage.css'

const LandingPage = () => {
  const navigate = useNavigate()
  const [activeMethod, setActiveMethod] = useState('requirement')

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="header-container">
          <div className="logo">
            <div className="logo-icon">☁️</div>
            <span className="logo-text">云投标书</span>
          </div>
          <nav className="nav-links">
            <a href="#features">功能特点</a>
            <a href="#methods">生成方式</a>
            <a href="#cases">成功案例</a>
            <a href="#pricing">价格方案</a>
          </nav>
          <div className="header-actions">
            <button className="btn-login" onClick={() => navigate('/login')}>登录</button>
            <button className="btn-register" onClick={() => navigate('/login')}>免费注册</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-main-title">
              免费AI写标书，<span className="highlight-text">10分钟快速生成完整方案</span>
            </h1>
	          </div>
	          <div className="hero-image">
	            <div className="hero-illustration">
	              <div className="illustration-bg"></div>
	              <div className="robot-icon">🤖</div>
	              <div className="hero-stat hero-stat-left">
	                <div className="stat-number">10分钟</div>
	                <div className="stat-label">快速生成</div>
	              </div>
	              <div className="hero-stat hero-stat-top-right">
	                <div className="stat-number">1000+</div>
	                <div className="stat-label">成功案例</div>
	              </div>
	              <div className="hero-stat hero-stat-bottom-right">
	                <div className="stat-number">98%</div>
	                <div className="stat-label">中标率</div>
	              </div>
	            </div>
	          </div>
        </div>
      </section>

      {/* Generation Methods Section */}
      <section className="methods-section" id="methods">
        <div className="section-header">
          <h2 className="section-title">两种生成方式，满足不同需求</h2>
          <p className="section-subtitle">选择最适合您的标书生成方式</p>
        </div>
        
        <div className="methods-tabs">
          <button 
            className={`method-tab ${activeMethod === 'requirement' ? 'active' : ''}`}
            onClick={() => setActiveMethod('requirement')}
          >
            <span className="tab-icon">📋</span>
            <span className="tab-text">按招标要求生成</span>
          </button>
          <button 
            className={`method-tab ${activeMethod === 'catalog' ? 'active' : ''}`}
            onClick={() => setActiveMethod('catalog')}
          >
            <span className="tab-icon">📑</span>
            <span className="tab-text">按已有目录生成</span>
          </button>
        </div>

        <div className="method-content">
          {activeMethod === 'requirement' ? (
            <div className="method-card">
              <div className="method-left">
                <h3 className="method-title">智能解析招标文件</h3>
                <p className="method-desc">
                  上传招标文件，AI自动解析要求，匹配知识库内容，生成符合要求的完整标书
                </p>
                <ul className="method-features">
                  <li>✓ 自动提取招标要求</li>
                  <li>✓ 智能匹配企业资质</li>
                  <li>✓ 精准响应评分点</li>
                  <li>✓ 一键生成完整方案</li>
                </ul>
                <button className="method-btn" onClick={() => navigate('/login')}>开始生成</button>
              </div>
              <div className="method-right">
                <div className="method-preview">
                  <div className="preview-header">招标文件解析</div>
                  <div className="preview-content">
                    <div className="preview-item">📄 项目需求分析</div>
                    <div className="preview-item">🎯 评分标准提取</div>
                    <div className="preview-item">✅ 资质要求匹配</div>
                    <div className="preview-item">📊 技术方案生成</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="method-card">
              <div className="method-left">
                <h3 className="method-title">自定义目录结构</h3>
                <p className="method-desc">
                  提供标书目录，AI根据章节自动填充内容，支持自定义调整和优化
                </p>
                <ul className="method-features">
                  <li>✓ 灵活的目录结构</li>
                  <li>✓ 智能内容填充</li>
                  <li>✓ 支持多次优化</li>
                  <li>✓ 导出多种格式</li>
                </ul>
                <button className="method-btn" onClick={() => navigate('/login')}>开始生成</button>
              </div>
              <div className="method-right">
                <div className="method-preview">
                  <div className="preview-header">目录结构示例</div>
                  <div className="preview-content">
                    <div className="preview-item">📑 第一章 项目概述</div>
                    <div className="preview-item">📑 第二章 技术方案</div>
                    <div className="preview-item">📑 第三章 实施计划</div>
                    <div className="preview-item">📑 第四章 售后服务</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="section-header">
          <h2 className="section-title">核心功能优势</h2>
          <p className="section-subtitle">专业AI技术，让标书制作更简单高效</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3 className="feature-title">极速生成</h3>
            <p className="feature-desc">10分钟完成千页标书，效率提升100倍</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3 className="feature-title">精准匹配</h3>
            <p className="feature-desc">智能分析招标要求，精准响应评分点</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3 className="feature-title">知识库管理</h3>
            <p className="feature-desc">企业资质、案例、方案统一管理</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3 className="feature-title">多次优化</h3>
            <p className="feature-desc">支持反复修改优化，直到满意为止</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💾</div>
            <h3 className="feature-title">多格式导出</h3>
            <p className="feature-desc">支持Word、PDF等多种格式导出</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3 className="feature-title">数据安全</h3>
            <p className="feature-desc">企业级加密，保障数据绝对安全</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">立即开始，让AI帮您写标书</h2>
          <p className="cta-subtitle">免费注册，即刻体验智能标书生成</p>
          <button className="cta-btn" onClick={() => navigate('/login')}>免费开始使用</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-container">
          <div className="footer-left">
            <div className="footer-logo">
              <div className="logo-icon">☁️</div>
              <span className="logo-text">云投标书</span>
            </div>
            <p className="footer-desc">专业的AI标书生成平台</p>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4>产品</h4>
              <a href="#features">功能特点</a>
              <a href="#methods">生成方式</a>
              <a href="#pricing">价格方案</a>
            </div>
            <div className="footer-column">
              <h4>支持</h4>
              <a href="#">帮助中心</a>
              <a href="#">联系我们</a>
              <a href="#">意见反馈</a>
            </div>
            <div className="footer-column">
              <h4>关于</h4>
              <a href="#">关于我们</a>
              <a href="#">用户协议</a>
              <a href="#">隐私政策</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 云投标书. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage

