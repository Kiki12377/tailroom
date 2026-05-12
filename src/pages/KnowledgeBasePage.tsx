import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, 
  Search, 
  Clock, 
  Eye, 
  Heart, 
  Star, 
  Tag, 
  Calendar, 
  User, 
  TrendingUp, 
  Award, 
  Lightbulb,
  Leaf,
  Sparkles
} from 'lucide-react';

const KnowledgeBasePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: '全部愈见', count: 156 },
    { id: 'health', name: '生命健康', count: 45 },
    { id: 'feeding', name: '自然营养', count: 38 },
    { id: 'training', name: '默契沟通', count: 32 },
    { id: 'grooming', name: '舒压美愈', count: 25 },
    { id: 'emergency', name: '紧急守护', count: 16 }
  ];

  const articles = [
    {
      id: 1,
      title: '生命温度计：如何感知它细微的体征变化',
      category: 'health',
      author: '张医生',
      date: '2024-01-15',
      readTime: '5分钟',
      views: 1250,
      likes: 89,
      tags: ['感知', '体征', '生命温度'],
      summary: '学会通过指尖与眼神，感知毛孩子身体发出的每一个求助信号，做它最敏锐的守护者。',
      featured: true,
      difficulty: 'beginner'
    },
    {
      id: 2,
      title: '初遇时光：幼年期生命免疫屏障构建指南',
      category: 'health',
      author: '李医生',
      date: '2024-01-12',
      readTime: '8分钟',
      views: 2100,
      likes: 156,
      tags: ['初遇', '生命屏障', '疫苗'],
      summary: '从第一针疫苗到第一场酣梦，为新成员建立起受用一生的自然免疫基石。',
      featured: true,
      difficulty: 'intermediate'
    },
    {
      id: 6,
      title: '建立同频：如何与狗狗达成深度情感联结',
      category: 'training',
      author: '训练师小刘',
      date: '2024-01-03',
      readTime: '12分钟',
      views: 3200,
      likes: 245,
      tags: ['情感联结', '灵魂同频', '正向引导'],
      summary: '超越简单的口令，用尊重与同理心构建一个不需要言语也能互通心意的默契空间。',
      featured: true,
      difficulty: 'beginner'
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '初阶感知';
      case 'intermediate': return '进阶共鸣';
      case 'advanced': return '深度愈见';
      default: return '探索中';
    }
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="flex justify-center">
            <div className="bg-primary/10 p-5 rounded-full shadow-inner">
              <BookOpen className="h-10 w-10 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground brand-font-cn tracking-widest">愈见知识库</h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              沉淀专业的养育智慧，让每一份爱都有据可依。在 TailRoom，学习也是一场自我疗愈。
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-16">
          <Card className="shadow-2xl shadow-primary/5 border-border/30 rounded-[2.5rem] p-8">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1 w-full relative">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary/30" />
                <Input
                  placeholder="搜索那些关于生命的问题..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-14 h-14 rounded-2xl border-border/40 focus-visible:ring-primary/20 bg-accent/5"
                />
              </div>
              <div className="flex gap-3 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant="ghost"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`whitespace-nowrap h-12 rounded-xl border transition-all ${
                      selectedCategory === category.id 
                        ? 'bg-primary text-primary-foreground border-primary' 
                        : 'border-border/30 hover:bg-primary/5 text-foreground/60'
                    }`}
                  >
                    {category.name} <span className="ml-1.5 opacity-40 text-[10px]">({category.count})</span>
                  </Button>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <Tabs defaultValue="articles" className="space-y-10">
              <TabsList className="bg-card/50 backdrop-blur-sm shadow-inner rounded-2xl p-1 h-14 w-full md:w-64">
                <TabsTrigger value="articles" className="rounded-xl flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-full">
                  知识画卷
                </TabsTrigger>
                <TabsTrigger value="featured" className="rounded-xl flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-full">
                  灵感推荐
                </TabsTrigger>
              </TabsList>

              <TabsContent value="articles" className="space-y-8 animate-in fade-in duration-500">
                {filteredArticles.map((article) => (
                  <Card key={article.id} className="shadow-xl border-border/30 hover:shadow-2xl transition-all duration-500 rounded-[2rem] overflow-hidden group">
                    <CardContent className="p-10">
                      <div className="flex flex-col md:flex-row gap-8">
                        <div className="flex-1 space-y-6">
                          <div className="space-y-4">
                            <div className="flex items-center gap-3">
                              {article.featured && (
                                <Badge variant="outline" className="border-secondary text-secondary-foreground bg-secondary/10 px-3">
                                  <Sparkles className="mr-1.5 h-3 w-3" /> 精选
                                </Badge>
                              )}
                              <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2 py-0.5 rounded-md">
                                {categories.find(c => c.id === article.category)?.name}
                              </span>
                            </div>
                            <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors cursor-pointer leading-snug">
                              {article.title}
                            </h3>
                            <p className="text-sm text-foreground/50 leading-relaxed italic border-l-2 border-primary/20 pl-4">
                              {article.summary}
                            </p>
                          </div>
                          
                          <div className="flex flex-wrap gap-2">
                            {article.tags.map((tag, index) => (
                              <Badge key={index} variant="ghost" className="bg-accent/20 text-primary/70 rounded-lg text-[10px] border border-primary/5">
                                #{tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center gap-6 pt-4 border-t border-border/20 text-[10px] font-bold text-foreground/40 uppercase tracking-tighter">
                            <div className="flex items-center gap-1.5"><User className="h-3 w-3" /> {article.author}</div>
                            <div className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {article.date}</div>
                            <div className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {article.readTime}</div>
                            <div className="flex items-center gap-1.5 ml-auto"><Heart className="h-3 w-3 text-destructive/40" /> {article.likes}</div>
                          </div>
                        </div>
                        
                        <div className="md:w-32 flex flex-col items-center md:items-end justify-between border-t md:border-t-0 md:border-l border-border/20 pt-6 md:pt-0 md:pl-6 shrink-0">
                          <Badge variant="outline" className="border-primary/20 text-primary text-[10px] font-bold px-4 py-1 rounded-full bg-primary/5">
                            {getDifficultyText(article.difficulty)}
                          </Badge>
                          <Button variant="link" className="text-primary font-bold group-hover:translate-x-1 transition-transform">
                            阅读全卷 <TrendingUp className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            {/* Expert Authors */}
            <Card className="shadow-xl border-border/30 bg-card rounded-[2.5rem] p-8 space-y-8">
              <div className="flex items-center gap-3 border-b border-border/20 pb-6">
                <Award className="h-6 w-6 text-primary" />
                <h4 className="text-lg font-bold text-foreground brand-font-cn">守护智者</h4>
              </div>
              <div className="space-y-6">
                {[
                  { name: '张医生', title: '首席疗愈师', avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face' },
                  { name: '训练师小刘', title: '行为共鸣专家', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face' }
                ].map((author, index) => (
                  <div key={index} className="flex items-center gap-4 group cursor-pointer">
                    <img src={author.avatar} alt={author.name} className="w-14 h-14 rounded-2xl object-cover ring-4 ring-primary/5 group-hover:ring-primary/20 transition-all shadow-sm" />
                    <div>
                      <h5 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{author.name}</h5>
                      <p className="text-[10px] text-foreground/40 font-medium uppercase tracking-widest">{author.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Tips */}
            <div className="p-10 bg-accent/20 border border-primary/10 rounded-[2.5rem] relative overflow-hidden group">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
              <div className="relative space-y-6">
                <div className="flex items-center gap-3">
                  <Lightbulb className="h-6 w-6 text-primary" />
                  <h4 className="text-sm font-bold text-primary uppercase tracking-widest">每日灵感</h4>
                </div>
                <div className="space-y-4">
                  <p className="text-xs text-foreground/60 leading-relaxed italic">
                    "在每一次喂食前，尝试用三秒钟的眼神交流，建立那种无声但深刻的默契。"
                  </p>
                  <p className="text-[10px] text-primary/40 font-bold text-right">— Spirit 的愈见随笔</p>
                </div>
              </div>
            </div>

            {/* Knowledge Stats */}
            <Card className="shadow-xl border-border/30 bg-primary text-primary-foreground rounded-[2.5rem] p-10 overflow-hidden relative">
              <div className="absolute bottom-0 right-0 p-4 opacity-10 rotate-12">
                <Leaf className="h-24 w-24" />
              </div>
              <div className="relative space-y-8">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60">智慧沉淀统计</h4>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <div className="text-3xl font-bold brand-font">156</div>
                    <div className="text-[10px] opacity-60 font-medium">知识画卷</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-3xl font-bold brand-font">25</div>
                    <div className="text-[10px] opacity-60 font-medium">驻站智者</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-3xl font-bold brand-font">12K</div>
                    <div className="text-[10px] opacity-60 font-medium">疗愈共鸣</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-3xl font-bold brand-font">98%</div>
                    <div className="text-[10px] opacity-60 font-medium">愈后欣喜</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBasePage;
