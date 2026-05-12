# Coze AI API 配置指南

本文档介绍如何配置 Coze AI API 以启用真实的智能体对话功能。

## 🔧 配置步骤

### 1. 获取 Coze API Token

1. 访问 [Coze 开放平台](https://www.coze.cn/)
2. 注册并登录您的账户
3. 创建应用并获取 API Token
4. 记录您的 Bot ID（智能体ID）

### 2. 配置环境变量

在项目根目录的 `.env` 文件中设置以下环境变量：

```bash
# Coze AI API Configuration
VITE_COZE_API_URL=https://api.coze.cn/v3/chat
VITE_COZE_BOT_ID=7557699991763189794
VITE_COZE_API_TOKEN=your_actual_api_token_here
```

**重要提醒：**
- 将 `your_actual_api_token_here` 替换为您的真实 API Token
- 如果您有不同的 Bot ID，请替换 `VITE_COZE_BOT_ID` 的值
- 请勿将真实的 API Token 提交到版本控制系统

### 3. API 接口规格

当前集成的 Coze API 规格如下：

```bash
curl -X POST 'https://api.coze.cn/v3/chat' \
-H "Authorization: Bearer YOUR_API_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "bot_id": "7557699991763189794",
  "user_id": "123456789",
  "stream": true,
  "additional_messages": [
    {
      "content": "hello",
      "content_type": "text",
      "role": "user",
      "type": "question"
    }
  ],
  "parameters": {}
}'
```

## 🚀 功能特性

### 已实现功能

- ✅ **流式响应支持** - 实时显示AI回复内容
- ✅ **错误处理机制** - 网络异常时的友好提示
- ✅ **模拟模式** - 未配置API时的演示功能
- ✅ **状态指示器** - 显示API连接状态
- ✅ **智能建议** - 根据对话内容提供相关问题建议
- ✅ **安全防护** - API Token 安全存储和使用

### 技术实现

1. **API 服务封装** (`src/services/cozeApi.ts`)
   - 统一的API调用接口
   - 流式响应处理
   - 错误处理和重试机制
   - 模拟响应功能

2. **UI 组件集成** (`src/pages/AIAssistantPage.tsx`)
   - 实时消息流显示
   - 加载状态管理
   - 用户交互优化
   - 响应式设计

## 🔒 安全注意事项

### API Token 安全

1. **环境变量存储**
   ```bash
   # ✅ 正确：使用环境变量
   VITE_COZE_API_TOKEN=your_token_here
   
   # ❌ 错误：直接写在代码中
   const token = "your_token_here";
   ```

2. **生产环境配置**
   - 使用服务器端环境变量
   - 定期轮换 API Token
   - 监控 API 使用情况

3. **访问控制**
   - 限制 API 调用频率
   - 实现用户身份验证
   - 记录 API 使用日志

## 🛠️ 开发调试

### 本地开发

```bash
# 1. 设置环境变量
cp .env.example .env
# 编辑 .env 文件，填入真实的 API Token

# 2. 启动开发服务器
npm run dev

# 3. 访问 AI 助手页面
# http://localhost:5173/ai-assistant
```

### 调试模式

如果未配置 API Token，系统会自动启用模拟模式：

- 显示 "演示模式" 状态标识
- 使用预设的智能响应
- 模拟流式输出效果
- 提供完整的交互体验

### 错误排查

1. **API 连接失败**
   - 检查网络连接
   - 验证 API Token 有效性
   - 确认 Bot ID 正确性

2. **响应异常**
   - 查看浏览器控制台错误
   - 检查 API 调用参数
   - 验证响应数据格式

## 📊 监控和优化

### 性能监控

- API 响应时间统计
- 错误率监控
- 用户交互分析

### 优化建议

1. **缓存策略**
   - 常见问题缓存
   - 用户会话管理
   - 响应内容优化

2. **用户体验**
   - 响应速度优化
   - 界面交互改进
   - 错误提示优化

## 🔄 更新和维护

### API 版本管理

- 定期检查 Coze API 更新
- 测试新版本兼容性
- 平滑升级策略

### 功能扩展

- 多模态输入支持（图片、语音）
- 对话历史管理
- 个性化设置
- 多语言支持

---

## 📞 技术支持

如果在配置过程中遇到问题，请：

1. 查看浏览器控制台错误信息
2. 检查网络连接和 API 配置
3. 参考 Coze 官方文档
4. 联系技术支持团队

**注意：** 请确保在生产环境中妥善保护您的 API Token，避免泄露给未授权用户。