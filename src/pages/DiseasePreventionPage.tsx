import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, 
  Calendar, 
  AlertTriangle, 
  CheckCircle,
  Thermometer,
  Eye,
  Heart,
  Stethoscope,
  Syringe,
  Clock,
  Activity,
  Search,
  Leaf,
  Sparkles
} from 'lucide-react';

const DiseasePreventionPage = () => {
  const [selectedPetType, setSelectedPetType] = useState('dog');

  const petTypes = [
    { id: 'dog', name: '狗狗', icon: '🐕' },
    { id: 'cat', name: '猫咪', icon: '🐱' }
  ];

  const vaccinationSchedule = {
    dog: [
      { name: '多联核心疫苗', ages: ['6-8周', '10-12周', '14-16周'], annual: true, description: '预防犬瘟热、细小病毒等核心烈性传染病。' },
      { name: '狂犬病疫苗', ages: ['12-16周'], annual: true, description: '法律规定必须接种，守护它也守护您的安全。' }
    ],
    cat: [
      { name: '猫三联疫苗', ages: ['6-8周', '10-12周', '14-16周'], annual: true, description: '预防猫瘟、猫鼻支及猫杯状病毒。' },
      { name: '狂犬病疫苗', ages: ['12-16周'], annual: true, description: '建立基础免疫屏障，预防狂犬病风险。' }
    ]
  };

  const commonDiseases = {
    dog: [
      { name: '犬瘟热', severity: 'high', symptoms: ['发热', '咳嗽', '流涕', '呕吐'], prevention: ['按时接种疫苗', '避免环境污染'], earlyWarning: '精神萎靡、食欲不振、眼部分泌物。' },
      { name: '皮肤健康', severity: 'medium', symptoms: ['瘙痒', '脱毛', '皮疹'], prevention: ['定期梳理', '保持环境干燥'], earlyWarning: '频繁抓挠、局部红肿。' }
    ],
    cat: [
      { name: '猫瘟', severity: 'high', symptoms: ['高热', '剧烈呕吐', '脱水'], prevention: ['加强疫苗屏障', '环境消杀'], earlyWarning: '突然拒食、精神沉郁。' },
      { name: '泌尿系统', severity: 'medium', symptoms: ['排尿困难', '频繁如厕'], prevention: ['充足饮水', '优质饮食'], earlyWarning: '如厕姿势异常、尿量减少。' }
    ]
  };

  const preventionTips = [
    { category: '日常护理', icon: <Heart className="h-6 w-6 text-primary" />, tips: ['定期梳理，检查生命状态。', '维护耳部与口腔的洁净。', '温和修剪，避免伤害。'] },
    { category: '环境卫生', icon: <Shield className="h-6 w-6 text-primary" />, tips: ['保持空间的空气流通。', '定期清洁毛孩子的起居用品。', '及时清理，维持清爽。'] }
  ];

  const currentVaccinations = vaccinationSchedule[selectedPetType as keyof typeof vaccinationSchedule];
  const currentDiseases = commonDiseases[selectedPetType as keyof typeof commonDiseases];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="flex justify-center">
            <div className="bg-primary/10 p-5 rounded-full shadow-inner">
              <Shield className="h-10 w-10 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground brand-font-cn tracking-widest">疾病预防屏障</h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              最好的愈见是未雨绸缪。TailRoom 为您的宠物建立全方位的健康防护体系。
            </p>
          </div>
        </div>

        {/* Pet Selection */}
        <div className="mb-16">
          <Card className="shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] p-8">
            <div className="space-y-6 text-center">
              <label className="text-sm font-bold tracking-widest text-primary uppercase flex items-center justify-center gap-2">
                <Search className="w-4 h-4" />
                识别生命频率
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

        <Tabs defaultValue="vaccination" className="space-y-12">
          <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-sm shadow-inner rounded-3xl p-1.5 h-auto">
            <TabsTrigger value="vaccination" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              免疫计划
            </TabsTrigger>
            <TabsTrigger value="diseases" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              风险感知
            </TabsTrigger>
            <TabsTrigger value="checkup" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              定期律动
            </TabsTrigger>
            <TabsTrigger value="prevention" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              养护心法
            </TabsTrigger>
          </TabsList>

          <TabsContent value="vaccination" className="animate-in fade-in duration-500">
            <Card className="shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] overflow-hidden">
              <div className="bg-primary/10 p-8 border-b border-primary/5 flex items-center justify-between">
                <CardTitle className="flex items-center text-xl text-primary font-bold">
                  <Syringe className="mr-3 h-5 w-5 opacity-70" />
                  免疫屏障刻度
                </CardTitle>
                <Badge variant="outline" className="border-primary/20 text-primary/70 bg-primary/5 font-normal">
                  {petTypes.find(p => p.id === selectedPetType)?.name} 专表
                </Badge>
              </div>
              <CardContent className="p-10 space-y-6">
                {currentVaccinations.map((vaccine, index) => (
                  <div key={index} className="bg-accent/10 border border-primary/5 rounded-[2rem] p-8 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-foreground">{vaccine.name}</h3>
                        <p className="text-xs text-foreground/50 max-w-lg">{vaccine.description}</p>
                      </div>
                      <Badge className={vaccine.annual ? 'bg-secondary text-secondary-foreground' : 'bg-primary text-primary-foreground'}>
                        {vaccine.annual ? '循环守护' : '基石防护'}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-border/20">
                      <div className="space-y-3">
                        <h4 className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                          <Calendar className="w-3 h-3" />
                          建议启程时刻
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {vaccine.ages.map((age, ageIndex) => (
                            <Badge key={ageIndex} variant="ghost" className="bg-white border border-border/30 text-foreground/60 rounded-lg px-3">
                              {age}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 bg-white/50 p-4 rounded-2xl">
                        <CheckCircle className="h-5 w-5 text-primary opacity-40" />
                        <p className="text-xs text-foreground/60">
                          {vaccine.annual ? '此项接种需每年维持感知深度。' : '完成基石接种后，生命屏障即已稳固。'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="diseases" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {currentDiseases.map((disease, index) => (
                <Card key={index} className="shadow-xl border-border/30 bg-card/50 backdrop-blur-sm rounded-[2.5rem] p-2 hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div className={`p-8 rounded-[2.2rem] space-y-6 ${disease.severity === 'high' ? 'bg-destructive/5' : 'bg-accent/30'}`}>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-foreground">{disease.name}</h3>
                      <Badge variant="outline" className={disease.severity === 'high' ? 'border-destructive/30 text-destructive' : 'border-primary/30 text-primary'}>
                        {disease.severity === 'high' ? '严峻挑战' : '温和风险'}
                      </Badge>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">体征表象</p>
                        <div className="flex flex-wrap gap-2">
                          {disease.symptoms.map((s, i) => (
                            <Badge key={i} variant="ghost" className="bg-white border border-border/20 text-foreground/60">{s}</Badge>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white/60 p-5 rounded-2xl border border-white space-y-2">
                        <h4 className="text-xs font-bold text-primary flex items-center gap-2">
                          <Eye className="w-3.5 h-3.5" />
                          Spirit 预警
                        </h4>
                        <p className="text-xs text-foreground/60 leading-relaxed">{disease.earlyWarning}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="prevention" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {preventionTips.map((category, index) => (
                <Card key={index} className="shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] p-10 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-2xl">{category.icon}</div>
                    <h3 className="text-xl font-bold text-foreground tracking-wide">{category.category}</h3>
                  </div>
                  <div className="space-y-4">
                    {category.tips.map((tip, i) => (
                      <div key={i} className="flex gap-4 p-4 bg-accent/10 rounded-2xl border border-primary/5">
                        <CheckCircle className="h-4 w-4 text-primary opacity-40 shrink-0 mt-0.5" />
                        <p className="text-sm text-foreground/70">{tip}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DiseasePreventionPage;
