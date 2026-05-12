/**
 * Coze AI API Service
 * 处理与Coze智能体的API通信
 */

interface CozeMessage {
  content: string;
  content_type: 'text';
  role: 'user' | 'assistant';
  type: 'question' | 'answer';
}

interface CozeRequest {
  bot_id: string;
  user_id: string;
  stream: boolean;
  additional_messages: CozeMessage[];
  parameters?: Record<string, any>;
}

interface CozeResponse {
  id: string;
  conversation_id: string;
  bot_id: string;
  created_at: number;
  last_error?: {
    code: number;
    msg: string;
  };
  status: 'created' | 'in_progress' | 'completed' | 'failed' | 'requires_action';
  usage?: {
    token_count: number;
    output_count: number;
    input_count: number;
  };
}

interface CozeStreamChunk {
  event: string;
  data: string;
}

class CozeApiService {
  private apiUrl: string;
  private botId: string;
  private apiToken: string;

  constructor() {
    this.apiUrl = import.meta.env.VITE_COZE_API_URL || 'https://api.coze.cn/v3/chat';
    this.botId = import.meta.env.VITE_COZE_BOT_ID || '7557699991763189794';
    this.apiToken = import.meta.env.VITE_COZE_API_TOKEN || '';
    
    if (!this.apiToken || this.apiToken === 'your_coze_api_token_here') {
      console.warn('Coze API Token not configured. Using mock responses.');
    }
  }

  /**
   * 发送消息到Coze智能体
   */
  async sendMessage(
    message: string, 
    userId: string = 'user_' + Date.now(),
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    // 如果没有配置真实的API Token，返回模拟响应
    if (!this.apiToken || this.apiToken === 'your_coze_api_token_here') {
      return this.getMockResponse(message, onChunk);
    }

    try {
      const requestBody: CozeRequest = {
        bot_id: this.botId,
        user_id: userId,
        stream: true,
        additional_messages: [
          {
            content: message,
            content_type: 'text',
            role: 'user',
            type: 'question'
          }
        ],
        parameters: {}
      };

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      // 处理流式响应
      if (response.body && onChunk) {
        return this.handleStreamResponse(response, onChunk);
      } else {
        const data = await response.json();
        return this.extractMessageFromResponse(data);
      }
    } catch (error) {
      console.error('Coze API Error:', error);
      // 发生错误时返回友好的错误消息
      return '抱歉，AI助手暂时无法响应，请稍后再试。如有紧急情况，请拨打我们的24小时热线：400-888-0000';
    }
  }

  /**
   * 处理流式响应
   */
  private async handleStreamResponse(response: Response, onChunk: (chunk: string) => void): Promise<string> {
    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';

    if (!reader) {
      throw new Error('Response body is not readable');
    }

    try {
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.event === 'conversation.message.delta' && data.data?.content) {
                const content = data.data.content;
                fullResponse += content;
                onChunk(content);
              }
            } catch (e) {
              // 忽略JSON解析错误
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }

    return fullResponse || '收到您的消息，正在为您分析...';
  }

  /**
   * 从响应中提取消息内容
   */
  private extractMessageFromResponse(data: any): string {
    // 根据Coze API的实际响应格式调整
    if (data.messages && data.messages.length > 0) {
      const lastMessage = data.messages[data.messages.length - 1];
      return lastMessage.content || '收到您的消息，正在为您分析...';
    }
    return '收到您的消息，正在为您分析...';
  }

  /**
   * 模拟AI响应（用于开发和演示）
   */
  private async getMockResponse(message: string, onChunk?: (chunk: string) => void): Promise<string> {
    const responses = this.generateMockResponse(message);
    
    if (onChunk) {
      // 模拟流式响应
      for (let i = 0; i < responses.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 50));
        onChunk(responses[i]);
      }
    }
    
    return responses.join('');
  }

  /**
   * 生成模拟响应内容
   */
  private generateMockResponse(message: string): string[] {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('不吃饭') || lowerMessage.includes('食欲')) {
      return [
        '您好！关于宠物食欲不振的问题，我来为您详细分析：\n\n',
        '🔍 **可能原因：**\n',
        '• 环境变化或压力导致\n',
        '• 食物不新鲜或口味不喜欢\n',
        '• 健康问题（牙齿疼痛、消化不良等）\n',
        '• 天气炎热影响食欲\n\n',
        '💡 **建议措施：**\n',
        '• 检查食物是否新鲜，尝试更换品牌\n',
        '• 观察是否有其他症状（呕吐、腹泻等）\n',
        '• 创造安静舒适的进食环境\n',
        '• 如果持续2-3天不进食，建议立即就医\n\n',
        '⚠️ **特别提醒：**如果伴随精神萎靡、呕吐等症状，请立即联系兽医！'
      ];
    }
    
    if (lowerMessage.includes('洗澡') || lowerMessage.includes('清洁')) {
      return [
        '关于宠物洗澡的问题，我来为您详细解答：\n\n',
        '🐕 **狗狗洗澡频率：**\n',
        '• 一般每2-4周洗一次\n',
        '• 短毛犬可以间隔更长时间\n',
        '• 长毛犬可能需要更频繁清洁\n\n',
        '🐱 **猫咪洗澡频率：**\n',
        '• 通常不需要经常洗澡\n',
        '• 长毛猫每2-3个月一次\n',
        '• 短毛猫每3-6个月一次\n\n',
        '💡 **洗澡注意事项：**\n',
        '• 使用宠物专用洗浴用品\n',
        '• 水温控制在37-39°C\n',
        '• 洗后及时吹干，避免感冒'
      ];
    }
    
    if (lowerMessage.includes('训练') || lowerMessage.includes('大小便')) {
      return [
        '宠物定点大小便训练是很重要的，让我为您提供专业指导：\n\n',
        '📍 **训练步骤：**\n',
        '1. 选择固定的排便地点\n',
        '2. 观察宠物排便前的信号\n',
        '3. 及时引导到指定地点\n',
        '4. 排便后立即给予奖励\n',
        '5. 清理其他地方的气味痕迹\n\n',
        '⏰ **最佳时机：**\n',
        '• 饭后15-30分钟\n',
        '• 睡醒后立即\n',
        '• 玩耍后\n',
        '• 每2-3小时引导一次\n\n',
        '🎯 **成功秘诀：**保持耐心和一致性，通常需要2-4周的坚持训练。'
      ];
    }
    
    if (lowerMessage.includes('疫苗') || lowerMessage.includes('接种')) {
      return [
        '疫苗接种是保护宠物健康的重要措施，让我为您详细介绍：\n\n',
        '🐕 **狗狗疫苗时间表：**\n',
        '• 6-8周：首次六联疫苗\n',
        '• 10-12周：第二次六联疫苗\n',
        '• 14-16周：第三次六联疫苗 + 狂犬疫苗\n',
        '• 之后每年加强一次\n\n',
        '🐱 **猫咪疫苗时间表：**\n',
        '• 6-8周：首次三联疫苗\n',
        '• 10-12周：第二次三联疫苗\n',
        '• 14-16周：第三次三联疫苗 + 狂犬疫苗\n\n',
        '⚠️ **重要提醒：**\n',
        '• 接种前确保宠物身体健康\n',
        '• 接种后1-2周内避免洗澡和剧烈运动\n',
        '• 建立完整的疫苗接种记录'
      ];
    }
    
    // 默认响应
    return [
      '您好！我是 TailRoom Spirit 🐾\n\n',
      '我可以为您提供专业的宠物疗愈建议，包括：\n',
      '• 健康问题咨询和生命守护\n',
      '• 科学养育和营养平衡\n',
      '• 默契训练和灵魂共鸣\n',
      '• 疾病预防和生命安全\n',
      '• 日常护理和温情清洁\n\n',
      '请详细描述您遇到的问题，我会为您提供针对性的愈见建议。',
      '如有紧急情况，请拨打我们的24小时守护热线：400-888-0000 📞'
    ];
  }

  /**
   * 检查API配置状态
   */
  isConfigured(): boolean {
    return !!(this.apiToken && this.apiToken !== 'your_coze_api_token_here');
  }

  /**
   * 获取配置状态信息
   */
  getConfigStatus(): { configured: boolean; message: string } {
    if (this.isConfigured()) {
      return {
        configured: true,
        message: '已连接到Coze AI智能体'
      };
    } else {
      return {
        configured: false,
        message: '使用模拟AI响应（请配置VITE_COZE_API_TOKEN以启用真实API）'
      };
    }
  }
}

export const cozeApiService = new CozeApiService();
export type { CozeMessage, CozeRequest, CozeResponse };