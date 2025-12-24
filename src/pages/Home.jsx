import './Home.css'

const Home = () => {
  return (
    <div className="dashboard-home">
      <h1 className="home-title">
        您的<span>智能标书生成</span>助手
      </h1>
      <p className="home-subtitle">
        按招标要求或已有目录，一键生成完整标书方案，让中标更简单。
      </p>

      {/* 主卡片：两个功能卡 */}
      <div className="home-card-grid">
        <div className="feature-card">
          <div className="feature-icon">✏️</div>
          <h3 className="feature-title">按招标要求生成</h3>
          <p className="feature-desc">上传招标文件，自动解析评分点并生成标书。</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📄</div>
          <h3 className="feature-title">按已有目录生成</h3>
          <p className="feature-desc">根据已有目录结构，AI 智能填充正文。</p>
        </div>
      </div>

      {/* 最近招标 */}
      <div className="recent-section">
        <div className="recent-header">最近招标</div>
        <div className="recent-item">
          <div className="recent-name">南京招标</div>
          <div className="recent-meta">
            <span className="recent-status">● 正在生成</span>
            <span className="recent-time">2025-12-24 15:05:28</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

