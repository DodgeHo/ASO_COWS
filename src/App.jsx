import { useState } from 'react'
import Login from './components/Login'
import Profile from './components/Profile'
import ScoreDialog from './components/ScoreDialog'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [showScoreDialog, setShowScoreDialog] = useState(false)

  const handleLogin = (loginData) => {
    // 模拟登录，实际项目中这里会调用API
    setUser({
      username: loginData.username,
      score: 100 // 默认初始积分
    })
    setShowScoreDialog(true) // 登录后立即显示积分计算对话框
  }

  const handleCalculateScore = (newScore) => {
    setUser(prev => ({
      ...prev,
      score: newScore
    }))
  }

  const handleLogout = () => {
    setUser(null)
    setShowScoreDialog(false)
  }

  const handleShowScoreDialog = () => {
    setShowScoreDialog(true)
  }

  const handleCloseScoreDialog = () => {
    setShowScoreDialog(false)
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <>
      <Profile 
        user={user} 
        onShowScoreDialog={handleShowScoreDialog}
        onLogout={handleLogout}
      />
      <ScoreDialog
        isOpen={showScoreDialog}
        onClose={handleCloseScoreDialog}
        onCalculateScore={handleCalculateScore}
      />
    </>
  )
}

export default App
