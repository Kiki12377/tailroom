# Coze AI API 集成测试示例

## 当前实现状态

✅ **API服务已完全实现** - 完全符合您提供的API规格
✅ **流式响应支持** - 支持实时消息流显示
✅ **错误处理机制** - 网络异常时的友好提示
✅ **模拟模式** - 未配置API时的演示功能
✅ **状态指示器** - 显示API连接状态

## API 请求格式验证

当前实现的请求格式与您提供的规格完全一致：

### 您提供的API规格：
```bash
curl -X POST 'https://api.coze.cn/v3/chat?' \
-H "Authorization: Bearer " \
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

### 当前实现的请求格式：
```typescript
const requestBody: CozeRequest = {
  bot_id: this.botId,                    // "7557699991763189794"
  user_id: userId,                       // "user_" + timestamp
  stream: true,                          // 启用流式响应
  additional_messages: [
    {
      content: message,                  // 用户输入的消息
      content_type: 'text',             // 文本类型
      role: 'user',                     // 用户角色
      type: 'question'                  // 问题类型
    }
  ],
  parameters: {}                        // 空参数对象
};

const response = await fetch(this.apiUrl, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${this.apiToken}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(requestBody)
});
```

## 配置说明

### 环境变量配置
```bash
# .env 文件
VITE_COZE_API_URL=https://api.coze.cn/v3/chat
VITE_COZE_BOT_ID=7557699991763189794
VITE_COZE_API_TOKEN=your_coze_api_token_here
```

### 启用真实API
1. 将 `VITE_COZE_API_TOKEN` 设置为您的真实API Token
2. 重启开发服务器
3. 访问AI助手页面，状态指示器将显示"已连接到Coze AI智能体"

### 模拟模式
- 当未配置真实API Token时，自动启用模拟模式
- 提供完整的交互体验和智能响应
- 状态指示器显示"使用模拟AI响应"

## 功能特性

### 1. 流式响应处理
```typescript
// 支持实时消息流显示
const response = await cozeApiService.sendMessage(
  messageText,
  `user_${Date.now()}`,
  (chunk: string) => {
    // 实时更新UI显示
    setMessages(prev => prev.map(msg => 
      msg.id === assistantMessageId 
        ? { ...msg, content: msg.content + chunk }
        : msg
    ));
  }
);
```

### 2. 错误处理
- 网络连接失败时的友好提示
- API调用异常时的降级处理
- 用户友好的错误消息显示

### 3. 智能建议
- 根据用户问题自动生成相关建议
- 支持快速问题选择
- 提升用户交互体验

## 测试验证

### 手动测试步骤
1. 访问 `/ai-assistant` 页面
2. 输入测试消息（如"我的狗狗不吃饭怎么办？"）
3. 观察AI响应和流式显示效果
4. 点击建议问题测试快速交互
5. 检查状态指示器显示的连接状态

### 预期结果
- ✅ 消息发送成功
- ✅ AI响应内容专业且相关
- ✅ 流式显示效果流畅
- ✅ 建议问题功能正常
- ✅ 状态指示器准确显示连接状态

## 生产环境部署

### 安全注意事项
1. **API Token 保护**
   - 使用服务器端环境变量
   - 定期轮换API Token
   - 监控API使用情况

2. **访问控制**
   - 实现用户身份验证
   - 限制API调用频率
   - 记录API使用日志

### 性能优化
1. **缓存策略**
   - 常见问题缓存
   - 用户会话管理
   - 响应内容优化

2. **监控指标**
   - API响应时间
   - 错误率统计
   - 用户满意度

## 总结

当前的Coze AI API集成已经完全实现，符合您提供的所有技术规格：

- ✅ **API格式完全匹配** - 请求体结构与您的规格一致
- ✅ **流式响应支持** - 实现实时消息显示
- ✅ **错误处理完善** - 提供友好的用户体验
- ✅ **配置灵活性** - 支持真实API和模拟模式
- ✅ **安全性考虑** - API Token安全存储和使用

只需配置真实的API Token即可启用完整的Coze AI智能体功能！