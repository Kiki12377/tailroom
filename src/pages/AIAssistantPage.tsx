import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Send, Bot, User, Sparkles, Heart, MessageCircle, Leaf } from 'lucide-react';
import { cozeApiService } from '@/services/cozeApi';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

const AIAssistantPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: '您好，这里是 TailRoom。我是您的生命守护灵 Spirit。很高兴能在这个温馨的空间遇见您。您可以和我聊聊关于毛孩子的健康、心情或是任何养育中的愈见瞬间，我会尽全力为您提供专业的支持与疗愈建议。',
      sender: 'assistant',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState<'connected' | 'mock' | 'error'>('mock');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const checkApiStatus = () => {
      const apiToken = import.meta.env.VITE_COZE_API_TOKEN;
      if (apiToken && apiToken !== 'your_coze_api_token_here') {
        setApiStatus('connected');
      } else {
        setApiStatus('mock');
      }
    };
    checkApiStatus();
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    const assistantMessageId = (Date.now() + 1).toString();
    const assistantMessage: Message = {
      id: assistantMessageId,
      content: '',
      sender: 'assistant',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMessage]);

    try {
      const response = await cozeApiService.sendMessage(
        userMessage.content,
        `user_${Date.now()}`,
        (chunk: string) => {
          setMessages(prev => prev.map(msg => 
            msg.id === assistantMessageId 
              ? { ...msg, content: msg.content + chunk }
              : msg
          ));
        }
      );

      setMessages(prev => prev.map(msg => 
        msg.id === assistantMessageId 
          ? { ...msg, content: response }
          : msg
      ));

    } catch (error) {
      console.error('发送消息失败:', error);
      setMessages(prev => prev.map(msg => 
        msg.id === assistantMessageId 
          ? { ...msg, content: '抱歉，我现在的思绪有些断开。请稍后再试，我会一直在这里等候。' }
          : msg
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  const quickQuestions = [
    "毛孩子最近食欲不太好...",
    "如何达成灵魂层面的默契？",
    "适合室内宠物的愈见活动",
    "TailRoom 自然营养建议",
    "发现它情绪低落怎么办？",
    "守护者的心态调适"
  ];

  const getStatusBadge = () => {
    switch (apiStatus) {
      case 'connected':
        return <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5">Spirit 守护已开启</Badge>;
      case 'mock':
        return <Badge variant="outline" className="border-accent/30 text-accent-foreground bg-accent/10">愈见感知模式</Badge>;
      case 'error':
        return <Badge variant="destructive">感知连接中断</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* 页面标题 */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-4">
              <div className="p-4 bg-primary/10 rounded-full text-primary">
                <Leaf className="w-8 h-8" />
              </div>
              <div className="text-left">
                <h1 className="text-4xl font-bold brand-font text-primary">TailRoom Spirit</h1>
                <p className="text-sm brand-font-cn text-primary/70 tracking-widest mt-0.5">您的生命守护灵</p>
              </div>
            </div>
            <p className="text-foreground/60 text-lg max-w-lg mx-auto leading-relaxed">
              在这里，每一个关于生命的问题都将被温柔倾听。
            </p>
            <div className="flex justify-center">
              {getStatusBadge()}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 左侧：快速引导 */}
            <div className="lg:col-span-4 space-y-6">
              <Card className="border-border/30 bg-card/50 backdrop-blur-sm rounded-[2rem] overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-sm font-bold tracking-widest text-primary uppercase flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    愈见引导
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {quickQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full text-left justify-start h-auto p-4 hover:bg-primary/5 rounded-2xl transition-all group"
                      onClick={() => handleQuickQuestion(question)}
                    >
                      <MessageCircle className="w-4 h-4 mr-3 text-primary/50 group-hover:text-primary" />
                      <span className="text-xs text-foreground/70 group-hover:text-foreground">{question}</span>
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <div className="p-6 bg-accent/20 rounded-[2rem] border border-primary/10 space-y-3">
                <h4 className="text-sm font-bold text-primary">关于 Spirit</h4>
                <p className="text-xs text-foreground/60 leading-relaxed">
                  Spirit 是 TailRoom 基于疗愈养育理念构建的生命守护灵，致力于通过专业知识与同理心，筑起生命的绿色屏障。
                </p>
              </div>
            </div>

            {/* 右侧：聊天区域 */}
            <Card className="lg:col-span-8 border-border/30 shadow-2xl shadow-primary/5 bg-card rounded-[2rem] overflow-hidden flex flex-col h-[650px]">
              <div className="p-6 border-b border-border/30 bg-white/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">与 Spirit 对话</h3>
                    <p className="text-[10px] text-primary">疗愈空间 · 守护中</p>
                  </div>
                </div>
                <Badge variant="outline" className="border-primary/10 text-[10px] text-primary font-normal">
                  加密安全连接
                </Badge>
              </div>

              {/* 消息列表 */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex gap-3 max-w-[85%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${
                        message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-accent text-primary'
                      }`}>
                        {message.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                      </div>
                      <div className={`space-y-1 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                        <div
                          className={`px-5 py-3 rounded-3xl text-sm leading-relaxed shadow-sm ${
                            message.sender === 'user'
                              ? 'bg-primary text-primary-foreground rounded-tr-none'
                              : 'bg-accent/40 text-foreground rounded-tl-none border border-primary/5'
                          }`}
                        >
                          {message.content}
                        </div>
                        <p className="text-[10px] text-foreground/30 px-2">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex gap-3 max-w-[85%] items-center">
                      <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                        <Bot className="w-4 h-4 text-primary animate-pulse" />
                      </div>
                      <div className="bg-accent/20 px-4 py-2 rounded-2xl flex space-x-1">
                        <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce delay-75"></div>
                        <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce delay-150"></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* 输入区域 */}
              <div className="p-6 bg-white/50 border-t border-border/30">
                <div className="relative flex items-center gap-3">
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="在这里写下您的思绪..."
                    className="flex-1 bg-white rounded-2xl border-border/30 h-14 pl-6 pr-14 focus-visible:ring-primary/20 shadow-inner"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isLoading}
                    size="icon"
                    className="absolute right-2 w-10 h-10 bg-primary hover:bg-primary/90 rounded-xl transition-all healing-shadow-hover"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-[10px] text-foreground/40 text-center mt-4">
                  每一个提问，都是通往更好守护的一步。
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantPage;
