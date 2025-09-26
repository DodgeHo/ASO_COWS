# 🐄 小牛游戏 (Cow Game)

一个基于 React + Vite 构建的现代化游戏应用，包含用户登录、积分系统和个人资料管理功能。

![游戏界面预览](小牛游戏%20组合图.jpeg)

## ✨ 特性

- 🔐 **用户登录系统** - 简洁美观的登录界面
- 📊 **智能积分计算** - 根据用户信息动态计算初始积分
- 👤 **个人资料管理** - 详细的用户信息和游戏统计展示
- 🎨 **现代化UI设计** - 响应式设计，支持移动端
- ⚡ **高性能** - 基于Vite构建，快速开发和部署

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 7.0.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:5173](http://localhost:5173) 查看应用

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 🎮 功能说明

### 登录系统
- 输入用户名和密码进行登录
- 登录后自动跳转到积分计算界面

### 积分计算
- 根据年龄、游戏经验、技能水平等因素计算初始积分
- 支持重新计算积分功能

### 个人主页
- 显示当前积分和等级
- 游戏统计信息
- 成就徽章系统（预留功能）

## 🛠️ 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **样式**: CSS3 (自定义样式)
- **状态管理**: React Hooks (useState)
- **开发工具**: ESLint

## 📁 项目结构

```
src/
├── components/          # 组件目录
│   ├── Login.jsx       # 登录组件
│   ├── Login.css       # 登录样式
│   ├── Profile.jsx     # 个人主页组件
│   ├── Profile.css     # 个人主页样式
│   ├── ScoreDialog.jsx # 积分对话框组件
│   └── ScoreDialog.css # 积分对话框样式
├── App.jsx             # 主应用组件
├── App.css             # 主应用样式
├── main.jsx            # 应用入口
└── index.css           # 全局样式
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 这个项目
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的修改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源许可证。

## 🔮 未来计划

- [ ] 添加实际的游戏功能
- [ ] 集成后端API
- [ ] 添加更多游戏统计
- [ ] 实现成就系统
- [ ] 添加多语言支持
- [ ] 移动端适配优化

## 📧 联系

如有问题，请提交 Issue 或联系开发者。

---

⭐ 如果这个项目对你有帮助，请给它一个 Star！
