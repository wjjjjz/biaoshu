import { useState } from 'react'
import './Knowledge.css'

const Knowledge = () => {
  const [folders] = useState([
    { id: 1, name: '成员知识库', size: '0.00MB' }
  ])

  return (
    <div className="knowledge">
      <div className="knowledge-layout">
        <aside className="knowledge-sidebar">
          <div className="sidebar-header">
            <h2 className="sidebar-title">企业知识库</h2>
            <button className="help-btn">❓ 如何使用知识库?</button>
          </div>

          <div className="search-section">
            <div className="search-box-sidebar">
              <input type="text" placeholder="请输入知识库名称" className="search-input" />
              <button className="add-btn">+</button>
            </div>
          </div>

          <div className="folders-list">
            {folders.map((folder) => (
              <div key={folder.id} className="folder-item active">
                <span className="folder-icon">📁</span>
                <div className="folder-info">
                  <div className="folder-name">{folder.name}</div>
                  <div className="folder-size">{folder.size}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="storage-info">
            <div className="storage-label">
              <span>空间使用</span>
              <span className="help-icon">❓</span>
            </div>
            <div className="storage-bar">
              <div className="storage-used" style={{ width: '0%' }}></div>
            </div>
            <div className="storage-text">0 / 500MB</div>
          </div>
        </aside>

        <main className="knowledge-main">
          <div className="main-header">
            <h1 className="main-title">企业知识库</h1>
          </div>

          <div className="upload-section">
            <div className="upload-card">
              <div className="upload-icon">📄</div>
              <h3 className="upload-title">年生上传智能文件整理功能</h3>
              <p className="upload-desc">
                支持的文件上传格式：docx、doc、pdf、xlsx、xls
              </p>
              <div className="upload-actions">
                <input
                  type="text"
                  placeholder="选择文件名称"
                  className="file-input"
                />
                <button className="upload-btn">📤 提交</button>
              </div>
            </div>
          </div>

          <div className="files-section">
            <div className="files-header">
              <div className="files-tabs">
                <span className="tab">文件名</span>
                <span className="tab">文件大小</span>
                <span className="tab">上传时间</span>
                <span className="tab">文件状态</span>
                <span className="tab">操作</span>
              </div>
            </div>

            <div className="empty-state">
              <div className="empty-content">
                <div className="empty-icon">📄</div>
                <p>暂无文件</p>
              </div>
            </div>

            <div className="pagination">
              <button className="page-btn">‹</button>
              <span className="page-info">共1页</span>
              <button className="page-number active">1</button>
              <button className="page-btn">›</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Knowledge

