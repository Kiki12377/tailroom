import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { useToast } from '@/hooks/use-toast';
import { 
  Stethoscope, 
  Clock, 
  Phone, 
  MessageCircle, 
  Heart,
  AlertCircle,
  CheckCircle,
  Star,
  User,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Leaf
} from 'lucide-react';

interface ConsultationForm {
  petName: string;
  petType: string;
  petAge: string;
  ownerName: string;
  phone: string;
  symptoms: string;
  urgency: string;
}

const HealthConsultationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('consultation');
  const { toast } = useToast();
  
  const form = useForm<ConsultationForm>({
    defaultValues: {
      petName: '',
      petType: '',
      petAge: '',
      ownerName: '',
      phone: '',
      symptoms: '',
      urgency: 'normal'
    }
  });

  const onSubmit = (data: ConsultationForm) => {
    console.log('Consultation form submitted:', data);
    toast({
      title: "咨询提交成功",
      description: "TailRoom 专家将在15分钟内为您开启专属愈见服务，请保持电话畅通。",
    });
    form.reset();
  };

  const consultationTypes = [
    {
      title: "紧急守护",
      description: "宠物出现紧急症状，需要立即处理",
      icon: <AlertCircle className="h-6 w-6 text-destructive" />,
      time: "5分钟内响应",
      price: "爱心免费",
      color: "border-destructive/20 bg-destructive/5"
    },
    {
      title: "常规愈见",
      description: "日常健康问题咨询和预防建议",
      icon: <Leaf className="h-6 w-6 text-primary" />,
      time: "15分钟内响应",
      price: "爱心免费",
      color: "border-primary/20 bg-primary/5"
    },
    {
      title: "深度会诊",
      description: "复杂病症的专家团队会诊服务",
      icon: <Star className="h-6 w-6 text-accent-foreground" />,
      time: "30分钟内响应",
      price: "爱心免费",
      color: "border-accent/20 bg-accent/5"
    }
  ];

  const experts = [
    {
      name: "张医生",
      title: "首席疗愈师",
      specialty: "内科、外科",
      experience: "15年",
      rating: 4.9,
      consultations: 5000,
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "李医生",
      title: "高级疗愈师",
      specialty: "皮肤科、营养学",
      experience: "12年",
      rating: 4.8,
      consultations: 3500,
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "王医生",
      title: "心理疗愈师",
      specialty: "行为学、心理学",
      experience: "10年",
      rating: 4.9,
      consultations: 2800,
      avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=100&h=100&fit=crop&crop=face"
    }
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="flex justify-center">
            <div className="bg-primary/10 p-5 rounded-full shadow-inner">
              <Stethoscope className="h-10 w-10 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground brand-font-cn tracking-widest">健康愈见咨询</h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              TailRoom 专业疗愈团队24小时在线，为每一个毛孩子提供及时的爱与关怀。
            </p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-12">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-card/50 backdrop-blur-sm shadow-inner rounded-3xl p-1.5 h-auto">
            <TabsTrigger value="consultation" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              在线咨询
            </TabsTrigger>
            <TabsTrigger value="types" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              咨询类型
            </TabsTrigger>
            <TabsTrigger value="experts" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              疗愈团队
            </TabsTrigger>
            <TabsTrigger value="common" className="rounded-2xl py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              常见疑问
            </TabsTrigger>
          </TabsList>

          {/* 在线咨询表单 */}
          <TabsContent value="consultation" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8">
                <Card className="shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] overflow-hidden">
                  <div className="bg-primary/10 p-8 border-b border-primary/5">
                    <CardTitle className="flex items-center text-2xl text-primary font-bold tracking-wide">
                      <MessageCircle className="mr-3 h-6 w-6 opacity-70" />
                      开启愈见对话
                    </CardTitle>
                    <p className="text-primary/70 text-sm mt-2">
                      请描述毛孩子的情况，我们将为您匹配最合适的疗愈师。
                    </p>
                  </div>
                  <CardContent className="p-8">
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <FormField
                            control={form.control}
                            name="petName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="flex items-center text-foreground/70 font-medium mb-2">
                                  <PawPrint className="mr-2 h-4 w-4 text-primary/50" />
                                  毛孩子姓名
                                </FormLabel>
                                <FormControl>
                                  <Input placeholder="如何称呼它？" className="rounded-2xl border-border/40 focus-visible:ring-primary/20 h-12" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="petType"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-foreground/70 font-medium mb-2">生命物种</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger className="rounded-2xl border-border/40 focus:ring-primary/20 h-12">
                                      <SelectValue placeholder="选择物种" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="rounded-2xl">
                                    <SelectItem value="dog">狗狗</SelectItem>
                                    <SelectItem value="cat">猫咪</SelectItem>
                                    <SelectItem value="other">其他</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <FormField
                            control={form.control}
                            name="petAge"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-foreground/70 font-medium mb-2">成长历程（年龄）</FormLabel>
                                <FormControl>
                                  <Input placeholder="例如：2岁3个月" className="rounded-2xl border-border/40 focus-visible:ring-primary/20 h-12" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="urgency"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-foreground/70 font-medium mb-2">紧急程度</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger className="rounded-2xl border-border/40 focus:ring-primary/20 h-12">
                                      <SelectValue />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="rounded-2xl">
                                    <SelectItem value="emergency">紧急救护</SelectItem>
                                    <SelectItem value="urgent">较急需</SelectItem>
                                    <SelectItem value="normal">日常咨询</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="symptoms"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-foreground/70 font-medium mb-2">状况描述</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="请描述目前的症状、持续时间以及您的担忧..."
                                  className="min-h-[160px] rounded-3xl border-border/40 focus-visible:ring-primary/20 p-6 leading-relaxed"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <FormField
                            control={form.control}
                            name="ownerName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="flex items-center text-foreground/70 font-medium mb-2">
                                  <User className="mr-2 h-4 w-4 text-primary/50" />
                                  主人称呼
                                </FormLabel>
                                <FormControl>
                                  <Input placeholder="如何称呼您？" className="rounded-2xl border-border/40 focus-visible:ring-primary/20 h-12" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="flex items-center text-foreground/70 font-medium mb-2">
                                  <Phone className="mr-2 h-4 w-4 text-primary/50" />
                                  联系方式
                                </FormLabel>
                                <FormControl>
                                  <Input placeholder="输入您的手机号" className="rounded-2xl border-border/40 focus-visible:ring-primary/20 h-12" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <Button 
                          type="submit" 
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-8 rounded-3xl text-xl shadow-xl shadow-primary/10 transition-transform active:scale-[0.98] duration-300"
                        >
                          开启守护对话 <Heart className="ml-2 h-6 w-6" />
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-4 space-y-8">
                <Card className="shadow-xl border-border/30 bg-accent/20 rounded-[2rem] overflow-hidden">
                  <CardHeader>
                    <CardTitle className="flex items-center text-primary font-bold tracking-wider text-sm uppercase">
                      <ShieldCheck className="mr-2 h-5 w-5 opacity-70" />
                      TailRoom 承诺
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-white p-2 rounded-xl">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-foreground">24/7 全天候在线</p>
                        <p className="text-xs text-foreground/50">任何时刻，我们都在这里听候您的思绪。</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-white p-2 rounded-xl">
                        <Leaf className="h-5 w-5 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-foreground">自然疗愈理念</p>
                        <p className="text-xs text-foreground/50">不仅关注生理病症，更关注心理健康。</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-white p-2 rounded-xl">
                        <Sparkles className="h-5 w-5 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-foreground">免费公益咨询</p>
                        <p className="text-xs text-foreground/50">让每一份爱，都能得到最基础的守护。</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="p-8 bg-card border border-border/30 rounded-[2rem] space-y-6">
                  <h4 className="text-lg font-bold text-primary brand-font">紧急呼救</h4>
                  <div className="space-y-4">
                    <div className="flex flex-col gap-1">
                      <p className="text-xs text-foreground/40 font-medium">疗愈热线</p>
                      <p className="text-2xl font-bold text-foreground tracking-tight">400-888-0000</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-xs text-foreground/40 font-medium">在线 Spirit</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-green-100/50 border-green-200 text-green-700 font-normal">实时在线</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* 其他 Tab 内容可以保持简洁或按需实现 */}
          <TabsContent value="types" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {consultationTypes.map((type, index) => (
                <Card key={index} className={`shadow-xl border-border/20 ${type.color} rounded-[2.5rem] p-4 group hover:shadow-2xl transition-all duration-500`}>
                  <CardHeader className="text-center space-y-6">
                    <div className="flex justify-center transition-transform duration-500 group-hover:-translate-y-2">
                      <div className="bg-white p-4 rounded-3xl shadow-sm">
                        {type.icon}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="text-xl font-bold text-foreground">{type.title}</CardTitle>
                      <CardDescription className="text-foreground/60 leading-relaxed text-sm px-4">
                        {type.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="text-center space-y-6 pb-8">
                    <div className="space-y-1">
                      <div className="flex items-center justify-center text-xs text-foreground/40 font-medium tracking-wide">
                        <Clock className="mr-1.5 h-3.5 w-3.5" />
                        {type.time}
                      </div>
                      <div className="text-3xl font-bold text-primary brand-font">{type.price}</div>
                    </div>
                    <Button 
                      onClick={() => setActiveTab('consultation')}
                      variant="ghost"
                      className="w-full bg-white hover:bg-white/80 rounded-2xl border border-primary/10 text-primary font-bold shadow-sm"
                    >
                      开启咨询
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="experts" className="animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {experts.map((expert, index) => (
                <Card key={index} className="shadow-xl border-border/30 bg-card/50 backdrop-blur-sm rounded-[2.5rem] p-2 hover:shadow-2xl transition-all duration-500">
                  <CardHeader className="text-center space-y-6">
                    <div className="flex justify-center">
                      <div className="relative">
                        <img 
                          src={expert.avatar} 
                          alt={expert.name}
                          className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl"
                        />
                        <div className="absolute bottom-0 right-0 bg-primary text-primary-foreground p-1.5 rounded-full border-2 border-white shadow-lg">
                          <CheckCircle className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-xl font-bold text-foreground">{expert.name}</CardTitle>
                      <CardDescription className="text-primary font-bold brand-font-cn text-sm tracking-widest">
                        {expert.title}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6 px-8 pb-8">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1 bg-white/50 p-3 rounded-2xl text-center">
                        <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">从业经验</p>
                        <p className="text-sm font-bold text-foreground">{expert.experience}</p>
                      </div>
                      <div className="space-y-1 bg-white/50 p-3 rounded-2xl text-center">
                        <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">好评率</p>
                        <p className="text-sm font-bold text-foreground">{expert.rating * 20}%</p>
                      </div>
                    </div>
                    <div className="space-y-2 border-t border-border/30 pt-4">
                      <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest mb-2">专业擅长</p>
                      <div className="flex flex-wrap gap-2">
                        {expert.specialty.split('、').map((s, i) => (
                          <Badge key={i} variant="outline" className="rounded-full border-primary/20 text-primary bg-primary/5 font-normal px-3 py-0.5">
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full bg-primary/10 hover:bg-primary/20 text-primary border-transparent rounded-2xl font-bold shadow-none">
                      发起预约咨询
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default HealthConsultationPage;
