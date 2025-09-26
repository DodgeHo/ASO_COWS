import React, { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      onLogin({ username, password });
    }
  };

  return (
    <div className="login-container">
      <div className="login-content">
        {/* 小牛Logo区域 */}
        <div className="logo-section">
          <div className="cow-logo">
            🐄
          </div>
          <h1 className="app-title">小牛游戏</h1>
        </div>

        {/* 登录表单 */}
        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <input
              type="text"
              placeholder="用户名"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <input
              type="password"
              placeholder="密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
            />
          </div>
          
          <button type="submit" className="login-button">
            登录
          </button>
        </form>

        {/* 底部链接 */}
        <div className="login-footer">
          <a href="#" className="footer-link">忘记密码？</a>
          <span className="separator">|</span>
          <a href="#" className="footer-link">新用户注册</a>
        </div>
      </div>
    </div>
  );
}

export default Login;