import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Clock, 
  Heart, 
  Scale,
  Utensils,
  Droplets,
  AlertTriangle,
  Calendar,
  PawPrint,
  Apple,
  Leaf,
  Sparkles
} from 'lucide-react';

const FeedingGuidePage = () => {
  const [selectedPetType, setSelectedPetType] = useState('dog');
  const [selectedAge, setSelectedAge] = useState('adult');

  const petTypes = [
    { id: 'dog', name: '狗狗', icon: '🐕' },
    { id: 'cat', name: '猫咪', icon: '🐱' }
  ];

  const ageGroups = [
    { id: 'puppy', name: '幼年期', range: '0-12个月' },
    { id: 'adult', name: '成年期', range: '1-7岁' },
    { id: 'senior', name: '长者期', range: '7岁以上' }
  ];

  const feedingSchedules = {
    dog: {
      puppy: { meals: 4, times: ['7:00', '12:00', '17:00', '21:00'], amount: '体重的3-4%', notes: '处于快速成长期，需要高频率、高营养密度的能量摄入。' },
      adult: { meals: 2, times: ['8:00', '18:00'], amount: '体重的2-3%', notes: '规律的两餐有助于维持稳定的代谢与体态。' },
      senior: { meals: 2, times: ['8:00', '17:00'], amount: '体重的2-2.5%', notes: '消化力逐渐温和，建议选择易于吸收的天然食材。' }
    },
    cat: {
      puppy: { meals: 4, times: ['7:00', '12:00', '17:00', '21:00'], amount: '体重的4-5%', notes: '小生命需要充足的蛋白质来构建强健的体魄。' },
      adult: { meals: 2, times: ['8:00', '19:00'], amount: '体重的2-3%', notes: '维持理想体重的关键在于精准的能量控制。' },
      senior: { meals: 2, times: ['8:00', '18:00'], amount: '体重的2-2.5%', notes: '关注肾脏健康，提供温润且低负担的饮食。' }
    }
  };

  const nutritionRequirements = {
    dog: {
      puppy: { protein: 28, fat: 17, fiber: 4, moisture: 10 },
      adult: { protein: 25, fat: 15, fiber: 4, moisture: 10 },
      senior: { protein: 23, fat: 12, fiber: 5, moisture: 10 }
    },
    cat: {
      puppy: { protein: 35, fat: 20, fiber: 3, moisture: 10 },
      adult: { protein: 32, fat: 18, fiber: 3, moisture: 10 },
      senior: { protein: 30, fat: 15, fiber: 4, moisture: 10 }
    }
  };

  const forbiddenFoods = {
    dog: [
      { name: '巧克力', danger: 'high', reason: '含有可可碱，会干扰神经系统' },
      { name: '洋葱/大蒜', danger: 'high', reason: '可能导致红细胞受损' },
      { name: '葡萄', danger: 'high', reason: '极易诱发严重的肾脏负担' }
    ],
    cat: [
      { name: '百合类植物', danger: 'high', reason: '极微量即可导致严重的生命危险' },
      { name: '洋葱/大蒜', danger: 'high', reason: '破坏红血球，引起贫血' },
      { name: '生鱼', danger: 'medium', reason: '可能破坏体内的维生素B1' }
    ]
  };

  const currentSchedule = feedingSchedules[selectedPetType as keyof typeof feedingSchedules][selectedAge as keyof typeof feedingSchedules.dog];
  const currentNutrition = nutritionRequirements[selectedPetType as keyof typeof nutritionRequirements][selectedAge as keyof typeof nutritionRequirements.dog];
  const currentForbidden = forbiddenFoods[selectedPetType as keyof typeof forbiddenFoods];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="flex justify-center">
            <div className="bg-primary/10 p-5 rounded-full shadow-inner">
              <Utensils className="h-10 w-10 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground brand-font-cn tracking-widest">科学养育</h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              每一口食物，都是一份关于成长的温柔告白。TailRoom 为您定制自然且科学的养育方案。
            </p>
          </div>
        </div>

        {/* Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <Card className="lg:col-span-12 shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <label className="text-sm font-bold tracking-widest text-primary uppercase flex items-center gap-2">
                  <PawPrint className="w-4 h-4" />
                  开启疗愈的第一步：选择生命类型
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {petTypes.map((type) => (
                    <Button
                      key={type.id}
                      variant="ghost"
                      onClick={() => setSelectedPetType(type.id)}
                      className={`h-24 rounded-3xl border-2 transition-all duration-300 ${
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
              
              <div className="space-y-6">
                <label className="text-sm font-bold tracking-widest text-primary uppercase flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  感知生命刻度：选择成长阶段
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {ageGroups.map((age) => (
                    <Button
                      key={age.id}
                      variant="ghost"
                      onClick={() => setSelectedAge(age.id)}
                      className={`h-24 flex flex-col rounded-3xl border-2 transition-all duration-300 ${
                        selectedAge === age.id 
                          ? 'bg-primary/10 border-primary text-primary' 
                          : 'border-border/30 hover:border-primary/20'
                      }`}
                    >
                      <span className="font-bold text-sm">{age.name}</span>
                      <span className="text-[10px] opacity-60 mt-1">{age.range}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="schedule" className="space-y-12">
          <TabsList className="grid w-full grid-cols-3 bg-card/50 backdrop-blur-sm shadow-inner rounded-3xl p-1.5 h-auto">
            <TabsTrigger value="schedule" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              时光食谱
            </TabsTrigger>
            <TabsTrigger value="nutrition" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              生命元素
            </TabsTrigger>
            <TabsTrigger value="forbidden" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              守护禁忌
            </TabsTrigger>
          </TabsList>

          <TabsContent value="schedule" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] overflow-hidden">
                  <div className="bg-primary/10 p-8 border-b border-primary/5">
                    <CardTitle className="flex items-center text-xl text-primary font-bold">
                      <Clock className="mr-3 h-5 w-5 opacity-70" />
                      每日食光节拍
                    </CardTitle>
                  </div>
                  <CardContent className="p-10 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-accent/20 p-6 rounded-3xl space-y-2 border border-primary/5">
                        <div className="flex items-center text-primary/70 mb-2">
                          <Utensils className="mr-2 h-4 w-4" />
                          <span className="text-xs font-bold uppercase tracking-widest">每日愈见频率</span>
                        </div>
                        <div className="text-3xl font-bold text-foreground brand-font">{currentSchedule.meals} <span className="text-sm font-normal">次餐食</span></div>
                      </div>
                      
                      <div className="bg-accent/20 p-6 rounded-3xl space-y-2 border border-primary/5">
                        <div className="flex items-center text-primary/70 mb-2">
                          <Scale className="mr-2 h-4 w-4" />
                          <span className="text-xs font-bold uppercase tracking-widest">建议摄入能量</span>
                        </div>
                        <div className="text-3xl font-bold text-foreground brand-font">{currentSchedule.amount}</div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-sm font-bold tracking-widest text-primary uppercase">建议投喂时刻</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {currentSchedule.times.map((time, index) => (
                          <div key={index} className="bg-white border border-border/30 p-4 rounded-2xl text-center shadow-sm">
                            <div className="text-[10px] text-foreground/40 mb-1 uppercase">时刻 {index + 1}</div>
                            <div className="text-xl font-bold text-primary brand-font">{time}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-secondary/30 p-6 rounded-3xl border border-secondary/50">
                      <div className="flex items-start gap-4">
                        <Sparkles className="h-5 w-5 text-primary mt-1 shrink-0" />
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-foreground">Spirit 的温馨叮咛</p>
                          <p className="text-xs text-foreground/60 leading-relaxed">{currentSchedule.notes}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="shadow-xl border-border/30 bg-accent/10 rounded-[2rem] p-8">
                  <h4 className="text-sm font-bold text-primary mb-6 flex items-center gap-2">
                    <Droplets className="w-4 h-4" />
                    纯净之源
                  </h4>
                  <ul className="space-y-4 text-xs text-foreground/60 leading-relaxed">
                    <li className="flex gap-2"><span>•</span> <span>全天候提供清澈新鲜的流动水源。</span></li>
                    <li className="flex gap-2"><span>•</span> <span>容器每日进行温和清洗。</span></li>
                    <li className="flex gap-2"><span>•</span> <span>静静观察饮水频率，它是健康的信标。</span></li>
                  </ul>
                </Card>

                <div className="p-8 bg-card border border-border/30 rounded-[2rem] space-y-4">
                  <h4 className="text-sm font-bold text-primary uppercase tracking-widest">养育心法</h4>
                  <div className="space-y-3 text-xs text-foreground/50 leading-relaxed italic">
                    <p>"定时定量，是建立信任的仪式感。"</p>
                    <p>"换粮如四季更替，需给予胃肠适应的时光。"</p>
                    <p>"餐后的静谧，是生命吸收养分的最好时刻。"</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="nutrition" className="animate-in fade-in duration-500">
            <Card className="shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] overflow-hidden">
              <div className="bg-primary/10 p-8 border-b border-primary/5">
                <CardTitle className="flex items-center text-xl text-primary font-bold">
                  <Apple className="mr-3 h-5 w-5 opacity-70" />
                  生命元素谱系
                </CardTitle>
              </div>
              <CardContent className="p-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                  <div className="space-y-8">
                    {[
                      { label: '自然蛋白质', value: currentNutrition.protein, color: 'bg-primary', desc: '构建生命活力的基石' },
                      { label: '天然脂肪', value: currentNutrition.fat, color: 'bg-accent-foreground', desc: '提供持久的能量与皮毛光泽' },
                      { label: '膳食纤维', value: currentNutrition.fiber, color: 'bg-primary/60', desc: '温和守护肠道平衡' },
                      { label: '生命之水', value: currentNutrition.moisture, color: 'bg-blue-400', desc: '维持体内循环的清澈' }
                    ].map((item, i) => (
                      <div key={i} className="space-y-3">
                        <div className="flex justify-between items-end">
                          <div className="space-y-1">
                            <span className="text-sm font-bold text-foreground">{item.label}</span>
                            <p className="text-[10px] text-foreground/40">{item.desc}</p>
                          </div>
                          <span className="text-xl font-bold text-primary brand-font">{item.value}%</span>
                        </div>
                        <Progress value={item.value * (item.label === '膳食纤维' ? 10 : 2.5)} className="h-2 bg-accent/30" />
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    <div className="bg-accent/5 p-8 rounded-[2rem] border border-primary/5 space-y-4">
                      <h4 className="text-sm font-bold text-primary flex items-center gap-2">
                        <Leaf className="w-4 h-4" />
                        微量愈见力
                      </h4>
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-foreground">深海 Omega 酸</p>
                          <p className="text-[10px] text-foreground/60 leading-relaxed">滋养每一寸肌肤，点亮双眸。源自天然鱼油的馈赠。</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-foreground">益生元力量</p>
                          <p className="text-[10px] text-foreground/60 leading-relaxed">建立稳固的肠道微生态，让吸收变得轻盈。</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="forbidden" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {currentForbidden.map((food, index) => (
                <Card key={index} className="shadow-xl border-border/30 bg-card hover:shadow-2xl transition-all duration-500 rounded-[2rem] p-6 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="bg-destructive/10 p-3 rounded-2xl">
                      <AlertTriangle className="h-6 w-6 text-destructive" />
                    </div>
                    <Badge variant="outline" className="border-destructive/20 text-destructive text-[10px] bg-destructive/5 uppercase tracking-tighter">
                      危险级别: {food.danger === 'high' ? '严禁' : '警惕'}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-foreground">{food.name}</h3>
                    <p className="text-xs text-foreground/60 leading-relaxed">
                      {food.reason}
                    </p>
                  </div>
                </Card>
              ))}
              <div className="md:col-span-3 p-8 bg-destructive/5 border border-destructive/20 rounded-[2rem] flex items-center gap-6">
                <Heart className="h-10 w-10 text-destructive opacity-30 shrink-0" />
                <p className="text-sm text-destructive/70 font-medium leading-relaxed italic">
                  "当您不确定某种食物是否安全时，‘不提供’是最高级的守护。Spirit 随时为您解答疑惑。"
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FeedingGuidePage;
