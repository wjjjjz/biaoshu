import './Templates.css'

const Templates = () => {
  return (
    <div className="templates">
      <div className="page-header">
        <h1 className="page-title">模板库</h1>
      </div>

      <div className="content-card">
        <div className="toolbar">
          <div className="search-box">
            <input type="text" placeholder="请输入模板名称" className="search-input" />
            <button className="search-btn">🔍 搜索</button>
          </div>
          <select className="filter-select">
            <option>业务类型</option>
          </select>
          <button className="create-btn">新增模板</button>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>模板名称</th>
                <th>业务类型</th>
                <th>模板标签</th>
                <th>模板文档</th>
                <th>最后编辑时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="6" className="empty-state">
                  <div className="empty-content">
                    <div className="empty-icon">📋</div>
                    <p>暂无模板</p>
                  </div>
                </td>
              </tr>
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

export default Templates

