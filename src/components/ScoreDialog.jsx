import React, { useState } from 'react';
import './ScoreDialog.css';

function ScoreDialog({ isOpen, onClose, onCalculateScore }) {
  const [formData, setFormData] = useState({
    age: '',
    experience: '',
    skillLevel: 'beginner',
    gameType: 'casual'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateInitialScore = () => {
    let baseScore = 100;
    
    // 根据年龄调整
    const age = parseInt(formData.age);
    if (age >= 18 && age <= 25) baseScore += 20;
    else if (age >= 26 && age <= 35) baseScore += 15;
    else if (age >= 36 && age <= 45) baseScore += 10;
    
    // 根据经验调整
    const experience = parseInt(formData.experience);
    baseScore += Math.min(experience * 5, 50);
    
    // 根据技能等级调整
    const skillMultiplier = {
      'beginner': 1,
      'intermediate': 1.2,
      'advanced': 1.5,
      'expert': 2
    };
    baseScore *= skillMultiplier[formData.skillLevel];
    
    // 根据游戏类型调整
    if (formData.gameType === 'competitive') {
      baseScore *= 1.3;
    }
    
    return Math.round(baseScore);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const initialScore = calculateInitialScore();
    onCalculateScore(initialScore);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="dialog-overlay">
      <div className="dialog-content">
        <div className="dialog-header">
          <h2>计算初始积分</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        
        <form className="score-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>年龄</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              placeholder="请输入年龄"
              min="10"
              max="100"
              required
            />
          </div>
          
          <div className="form-row">
            <label>游戏经验（年）</label>
            <input
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              placeholder="游戏经验年数"
              min="0"
              max="20"
              required
            />
          </div>
          
          <div className="form-row">
            <label>技能水平</label>
            <select
              name="skillLevel"
              value={formData.skillLevel}
              onChange={handleInputChange}
            >
              <option value="beginner">新手</option>
              <option value="intermediate">中级</option>
              <option value="advanced">高级</option>
              <option value="expert">专家</option>
            </select>
          </div>
          
          <div className="form-row">
            <label>游戏类型偏好</label>
            <select
              name="gameType"
              value={formData.gameType}
              onChange={handleInputChange}
            >
              <option value="casual">休闲游戏</option>
              <option value="competitive">竞技游戏</option>
            </select>
          </div>
          
          <div className="dialog-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="calculate-button">
              计算积分
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ScoreDialog;