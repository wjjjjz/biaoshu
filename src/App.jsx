import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Home from './pages/Home'
import MyBids from './pages/MyBids'
import Templates from './pages/Templates'
import Knowledge from './pages/Knowledge'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        {/* 公开页面 */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        {/* 控制台页面 */}
        <Route path="/dashboard" element={
          <Layout>
            <Home />
          </Layout>
        } />
        <Route path="/my-bids" element={
          <Layout>
            <MyBids />
          </Layout>
        } />
        <Route path="/templates" element={
          <Layout>
            <Templates />
          </Layout>
        } />
        <Route path="/knowledge" element={
          <Layout>
            <Knowledge />
          </Layout>
        } />
      </Routes>
    </Router>
  )
}

export default App

