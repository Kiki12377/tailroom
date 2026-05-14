import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  GraduationCap, 
  Target, 
  Clock, 
  Award,
  Heart,
  AlertTriangle,
  CheckCircle,
  Play,
  Star,
  Zap,
  Brain,
  Leaf,
  Sparkles
} from 'lucide-react';

const BehaviorTrainingPage = () => {
  const [selectedPetType, setSelectedPetType] = useState('dog');
  const [selectedTraining, setSelectedTraining] = useState<string | null>(null);

  const petTypes = [
    { id: 'dog', name: '狗狗', icon: '🐕' },
    { id: 'cat', name: '猫咪', icon: '🐱' }
  ];

  const basicTraining = {
    dog: [
      { id: 'sit', name: '安然坐下', difficulty: 'easy', duration: '1-2周', description: '基础的信任与服从，是所有沟通的开端。', steps: ['让它感知零食的存在', '引导视线向上方移动', '在坐下的瞬间轻柔指令', '给予赞美与温和奖励'], tips: ['保持静谧的训练环境', '每次沟通控制在5-10分钟', '耐心是最好的催化剂'] },
      { id: 'stay', name: '静心等待', difficulty: 'medium', duration: '2-3周', description: '训练内在的自控力，建立沉稳的性格。', steps: ['从坐下姿态开始', '施展温和的停止手势', '退后一小步，维持静止', '回到身边给予肯定'], tips: ['从极短的时光开始', '逐渐增加空间的距离', '保持手势的一致性'] }
    ],
    cat: [
      { id: 'litter', name: '洁净律动', difficulty: 'easy', duration: '1-2周', description: '引导猫咪在专属空间完成自然的生理律动。', steps: ['安置在隐蔽且宁静的角落', '使用质感温润的天然猫砂', '观察它的生理信号', '维持空间的极致洁净'], tips: ['空间需足够舒展', '避免安置在嘈杂地带', '每日进行温和清理'] }
    ]
  };

  const trainingSchedule = [
    { time: '晨曦 (7:00-8:00)', activity: '基础默契练习', duration: '10分钟' },
    { time: '午后 (15:00-16:00)', activity: '互动游戏愈见', duration: '20分钟' },
    { time: '薄暮 (18:00-19:00)', activity: '舒压散步探索', duration: '30分钟' }
  ];

  const currentTraining = basicTraining[selectedPetType as keyof typeof basicTraining];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="flex justify-center">
            <div className="bg-primary/10 p-5 rounded-full shadow-inner">
              <GraduationCap className="h-10 w-10 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground brand-font-cn tracking-widest">默契沟通训练</h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              沟通不是命令，而是灵魂的同频共振。TailRoom 助您与毛孩子建立深层的情感联结。
            </p>
          </div>
        </div>

        {/* Selection */}
        <div className="mb-16">
          <Card className="shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] p-8">
            <div className="space-y-6 text-center">
              <label className="text-sm font-bold tracking-widest text-primary uppercase flex items-center justify-center gap-2">
                <Target className="w-4 h-4" />
                感应训练对象
              </label>
              <div className="flex justify-center gap-6">
                {petTypes.map((type) => (
                  <Button
                    key={type.id}
                    variant="ghost"
                    onClick={() => setSelectedPetType(type.id)}
                    className={`h-24 w-40 rounded-3xl border-2 transition-all duration-300 ${
                      selectedPetType === type.id 
                        ? 'bg-primary/10 border-primary text-primary' 
                        : 'border-border/30 hover:border-primary/20'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">{type.icon}</div>
                      <div className="font-bold">{type.name}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="basic" className="space-y-12">
          <TabsList className="grid w-full grid-cols-3 bg-card/50 backdrop-blur-sm shadow-inner rounded-3xl p-1.5 h-auto">
            <TabsTrigger value="basic" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              基础默契
            </TabsTrigger>
            <TabsTrigger value="schedule" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              时光计划
            </TabsTrigger>
            <TabsTrigger value="tips" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              沟通心法
            </TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {currentTraining.map((training) => (
                    <Card 
                      key={training.id} 
                      className={`shadow-xl border-2 cursor-pointer transition-all duration-500 rounded-[2rem] p-2 ${
                        selectedTraining === training.id 
                          ? 'border-primary bg-primary/5 shadow-2xl' 
                          : 'border-border/30 hover:border-primary/20'
                      }`}
                      onClick={() => setSelectedTraining(selectedTraining === training.id ? null : training.id)}
                    >
                      <CardHeader className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <CardTitle className="text-lg font-bold text-foreground">{training.name}</CardTitle>
                          <Badge variant="outline" className="border-primary/20 text-primary text-[10px] uppercase font-bold">
                            {training.difficulty === 'easy' ? '初阶' : '进阶'}
                          </Badge>
                        </div>
                        <CardDescription className="text-xs text-foreground/50">{training.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="px-6 pb-6 pt-0">
                        <div className="flex items-center text-[10px] text-foreground/40 font-bold uppercase tracking-widest">
                          <Clock className="mr-1.5 h-3 w-3" />
                          历程: {training.duration}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {selectedTraining && (
                  <Card className="shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-primary/10 p-8 border-b border-primary/5">
                      <CardTitle className="text-xl font-bold text-primary">
                        {currentTraining.find(t => t.id === selectedTraining)?.name} · 愈见步骤
                      </CardTitle>
                    </div>
                    <CardContent className="p-10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                          <h3 className="text-sm font-bold tracking-widest text-primary uppercase flex items-center gap-2">
                            <Play className="w-4 h-4" />
                            实践指引
                          </h3>
                          <div className="space-y-4">
                            {currentTraining.find(t => t.id === selectedTraining)?.steps.map((step, index) => (
                              <div key={index} className="flex gap-4 p-4 bg-accent/10 rounded-2xl border border-primary/5">
                                <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                                  {index + 1}
                                </div>
                                <span className="text-sm text-foreground/70 leading-relaxed">{step}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-6">
                          <h3 className="text-sm font-bold tracking-widest text-primary uppercase flex items-center gap-2">
                            <Brain className="w-4 h-4" />
                            心法感悟
                          </h3>
                          <div className="space-y-4">
                            {currentTraining.find(t => t.id === selectedTraining)?.tips.map((tip, index) => (
                              <div key={index} className="flex gap-3 items-start">
                                <CheckCircle className="h-4 w-4 text-primary opacity-40 shrink-0 mt-1" />
                                <span className="text-xs text-foreground/60 leading-relaxed italic">{tip}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              <div className="lg:col-span-4 space-y-8">
                <Card className="shadow-xl border-border/30 bg-card rounded-[2rem] p-8 space-y-6">
                  <h4 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    沟通原则
                  </h4>
                  <div className="space-y-4">
                    {[
                      '正向强化，以爱为引。',
                      '耐心是通往灵魂的桥梁。',
                      '简短高效，保持愉悦。',
                      '拒绝任何形式的强迫。'
                    ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <Leaf className="h-3.5 w-3.5 text-primary opacity-30" />
                        <p className="text-xs text-foreground/60">{text}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                <div className="p-8 bg-accent/20 border border-primary/10 rounded-[2rem] space-y-4">
                  <div className="bg-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-xs text-primary font-bold">Spirit 提醒</p>
                  <p className="text-xs text-foreground/60 leading-relaxed">
                    训练不应是负担。如果您或毛孩子感到疲惫，请停下来，静静享受当下的陪伴。
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="schedule" className="animate-in fade-in duration-500">
            <Card className="shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] p-10">
              <div className="space-y-8">
                <div className="flex items-center gap-4 border-b border-border/30 pb-6">
                  <Sparkles className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground brand-font-cn">时光默契表</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {trainingSchedule.map((item, index) => (
                    <div key={index} className="relative p-8 bg-card border border-border/30 rounded-3xl hover:border-primary/30 transition-colors group">
                      <div className="absolute top-0 right-0 p-4">
                        <span className="text-[10px] font-bold text-primary/30 uppercase tracking-widest">#{index + 1}</span>
                      </div>
                      <div className="space-y-4">
                        <p className="text-xs font-bold text-primary">{item.time}</p>
                        <h4 className="text-xl font-bold text-foreground">{item.activity}</h4>
                        <div className="flex items-center text-[10px] text-foreground/40 font-bold">
                          <Clock className="mr-1.5 h-3 w-3" />
                          建议时长: {item.duration}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default BehaviorTrainingPage;
