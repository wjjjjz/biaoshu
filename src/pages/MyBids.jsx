import { useState } from 'react'
import './MyBids.css'

const MyBids = () => {
  const [bids] = useState([
    {
      id: 1,
      name: '南京招标',
      type: '招标书',
      status: '正在生成',
      updateTime: '2025-12-24 15:05:38'
    }
  ])

  return (
    <div className="my-bids">
      <div className="page-header">
        <h1 className="page-title">我的标书</h1>
      </div>

      <div className="content-card">
        <div className="toolbar">
          <div className="search-box">
            <input type="text" placeholder="请输入标书名称" className="search-input" />
            <button className="search-btn">🔍 搜索</button>
          </div>
          <div className="filters">
            <select className="filter-select">
              <option>标书类型</option>
            </select>
            <select className="filter-select">
              <option>标书状态</option>
            </select>
          </div>
          <button className="create-btn">创建标书</button>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>标书名称</th>
                <th>标书类型</th>
                <th>标书状态</th>
                <th>最后编辑时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {bids.map((bid) => (
                <tr key={bid.id}>
                  <td>
                    <div className="bid-name">
                      <span className="file-icon">📄</span>
                      {bid.name}
                    </div>
                  </td>
                  <td>{bid.type}</td>
                  <td>
                    <span className="status-badge status-generating">● {bid.status}</span>
                  </td>
                  <td>{bid.updateTime}</td>
                  <td>
                    <div className="actions">
                      <button className="action-btn">编辑</button>
                      <button className="action-btn">删除</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <button className="page-btn">‹</button>
          <span className="page-info">共1页</span>
          <button className="page-number active">1</button>
          <button className="page-btn">›</button>
        </div>
      </div>
    </div>
  )
}

export default MyBids

