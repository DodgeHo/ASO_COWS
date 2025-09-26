import React from 'react';
import './Profile.css';

function Profile({ user, onShowScoreDialog, onLogout }) {
  const getScoreLevel = (score) => {
    if (score >= 500) return { level: '专家', color: '#f59e0b', icon: '👑' };
    if (score >= 300) return { level: '高手', color: '#8b5cf6', icon: '⭐' };
    if (score >= 200) return { level: '熟练', color: '#06b6d4', icon: '🔥' };
    if (score >= 100) return { level: '新手', color: '#10b981', icon: '🌱' };
    return { level: '入门', color: '#6b7280', icon: '🐣' };
  };

  const scoreInfo = getScoreLevel(user.score);

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="user-avatar">
          <span className="avatar-text">{user.username.charAt(0).toUpperCase()}</span>
        </div>
        <div className="user-info">
          <h2 className="username">{user.username}</h2>
          <p className="user-subtitle">小牛游戏玩家</p>
        </div>
        <button className="logout-button" onClick={onLogout}>
          退出登录
        </button>
      </div>

      <div className="score-section">
        <div className="score-card">
          <div className="score-header">
            <span className="score-icon">{scoreInfo.icon}</span>
            <div className="score-info">
              <h3 className="score-title">当前积分</h3>
              <div className="score-value">{user.score}</div>
            </div>
            <div className="score-level" style={{ color: scoreInfo.color }}>
              {scoreInfo.level}
            </div>
          </div>
          
          <div className="score-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ 
                  width: `${Math.min((user.score / 500) * 100, 100)}%`,
                  background: `linear-gradient(90deg, ${scoreInfo.color}aa, ${scoreInfo.color})`
                }}
              ></div>
            </div>
            <div className="progress-text">
              {user.score < 500 ? `距离下一级还需 ${500 - (user.score % 100)} 分` : '已达到最高级别！'}
            </div>
          </div>
        </div>

        <button className="recalculate-button" onClick={onShowScoreDialog}>
          重新计算积分
        </button>
      </div>

      <div className="stats-section">
        <h3 className="stats-title">游戏统计</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-icon">🎮</div>
            <div className="stat-info">
              <div className="stat-value">0</div>
              <div className="stat-label">游戏次数</div>
            </div>
          </div>
          
          <div className="stat-item">
            <div className="stat-icon">🏆</div>
            <div className="stat-info">
              <div className="stat-value">0</div>
              <div className="stat-label">获胜次数</div>
            </div>
          </div>
          
          <div className="stat-item">
            <div className="stat-icon">⏱️</div>
            <div className="stat-info">
              <div className="stat-value">0</div>
              <div className="stat-label">游戏时长</div>
            </div>
          </div>
          
          <div className="stat-item">
            <div className="stat-icon">📈</div>
            <div className="stat-info">
              <div className="stat-value">0%</div>
              <div className="stat-label">胜率</div>
            </div>
          </div>
        </div>
      </div>

      <div className="achievements-section">
        <h3 className="achievements-title">成就徽章</h3>
        <div className="achievements-grid">
          <div className="achievement-item locked">
            <div className="achievement-icon">🏅</div>
            <div className="achievement-name">初来乍到</div>
          </div>
          
          <div className="achievement-item locked">
            <div className="achievement-icon">🎯</div>
            <div className="achievement-name">百发百中</div>
          </div>
          
          <div className="achievement-item locked">
            <div className="achievement-icon">💎</div>
            <div className="achievement-name">钻石玩家</div>
          </div>
          
          <div className="achievement-item locked">
            <div className="achievement-icon">👑</div>
            <div className="achievement-name">游戏大师</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;