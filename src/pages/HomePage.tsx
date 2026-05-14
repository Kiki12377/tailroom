import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Stethoscope, 
  BookOpen, 
  Shield, 
  GraduationCap, 
  MessageCircle, 
  Star,
  ArrowRight,
  Users,
  Award,
  Clock,
  Leaf,
  Sparkles
} from 'lucide-react';

const HomePage: React.FC = () => {
  const services = [
    {
      icon: <Stethoscope className="h-8 w-8 text-primary" />,
      title: "愈见咨询",
      description: "专业兽医团队提供24小时在线健康咨询服务",
      link: "/health-consultation",
      color: "bg-accent/50"
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: "科学养育",
      description: "科学的养育方案，让您的毛孩子健康成长",
      link: "/feeding-guide",
      color: "bg-secondary/50"
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "疾病预防",
      description: "预防胜于治疗，筑起生命的绿色屏障",
      link: "/disease-prevention",
      color: "bg-accent/50"
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: "默契训练",
      description: "行为专家指导，达成灵魂深处的默契共鸣",
      link: "/behavior-training",
      color: "bg-secondary/50"
    },
    {
      icon: <MessageCircle className="h-8 w-8 text-primary" />,
      title: "TailRoom Spirit",
      description: "您的生命守护灵，即时解答关于爱的所有疑问",
      link: "/spirit",
      color: "bg-accent/50"
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: "愈见知识库",
      description: "沉淀专业的养育智慧，让每一份爱都有据可依",
      link: "/knowledge-base",
      color: "bg-secondary/50"
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "生命档案管理",
      description: "建立专属生命档案，缔结终身的守护契约",
      link: "/pet-profile",
      color: "bg-accent/50"
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "愈见互动社区",
      description: "分享生命瞬间，与同频的守护者交流共鸣",
      link: "/pet-community",
      color: "bg-secondary/50"
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "愈见救助",
      description: "让流浪的生命在温暖中重逢，守护城市的微光",
      link: "/stray-cat-rescue",
      color: "bg-accent/50"
    }
  ];

  const stats = [
    { icon: <Users className="h-6 w-6" />, number: "50,000+", label: "服务用户" },
    { icon: <Heart className="h-6 w-6" />, number: "100,000+", label: "守护宠物" },
    { icon: <Award className="h-6 w-6" />, number: "98%", label: "满意度" },
    { icon: <Clock className="h-6 w-6" />, number: "24/7", label: "在线服务" }
  ];

  const testimonials = [
    {
      name: "张女士",
      pet: "金毛犬 - 豆豆",
      content: "TailRoom 的专家团队非常专业，豆豆的健康问题得到了及时解决，现在活泼可爱！",
      rating: 5
    },
    {
      name: "李先生",
      pet: "英短猫 - 咪咪",
      content: "Spirit 伙伴24小时在线真的很方便，半夜咪咪不舒服时也能及时得到专业建议。",
      rating: 5
    },
    {
      name: "王女士",
      pet: "比熊犬 - 小白",
      content: "喂养指导非常详细，小白现在毛发亮丽，身体健康，感谢专业的服务！",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Clover background decorations */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* shared clover path — each SVG re-uses the same path */}

        {/* Top-left large — slow float */}
        <svg style={{'--clover-duration':'9s','--clover-delay':'0s','--clover-base-rotate':'12deg'} as React.CSSProperties}
          className="clover-float absolute -top-6 -left-4 w-40 h-40 opacity-20 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>

        {/* Top-left small — drift */}
        <svg style={{'--clover-duration':'7s','--clover-delay':'-2s','--clover-base-rotate':'-6deg'} as React.CSSProperties}
          className="clover-drift absolute top-24 left-12 w-20 h-20 opacity-15 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>

        {/* Top-right medium — slow spin */}
        <svg style={{'--clover-duration':'22s','--clover-delay':'-5s'} as React.CSSProperties}
          className="clover-spin absolute top-10 right-16 w-28 h-28 opacity-18 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>

        {/* Top-center small — float */}
        <svg style={{'--clover-duration':'6s','--clover-delay':'-1s','--clover-base-rotate':'12deg'} as React.CSSProperties}
          className="clover-float absolute -top-8 right-1/3 w-16 h-16 opacity-13 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>

        {/* Mid-left large — drift */}
        <svg style={{'--clover-duration':'11s','--clover-delay':'-3s','--clover-base-rotate':'-20deg'} as React.CSSProperties}
          className="clover-drift absolute top-1/3 -left-6 w-36 h-36 opacity-15 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>

        {/* Mid-right — slow spin */}
        <svg style={{'--clover-duration':'28s','--clover-delay':'-8s'} as React.CSSProperties}
          className="clover-spin absolute top-1/2 -right-4 w-32 h-32 opacity-18 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>

        {/* Center-left small — float */}
        <svg style={{'--clover-duration':'8s','--clover-delay':'-4s','--clover-base-rotate':'15deg'} as React.CSSProperties}
          className="clover-float absolute top-[45%] left-1/4 w-14 h-14 opacity-13 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>

        {/* Center-right — drift */}
        <svg style={{'--clover-duration':'9s','--clover-delay':'-6s','--clover-base-rotate':'-12deg'} as React.CSSProperties}
          className="clover-drift absolute top-[60%] right-1/4 w-20 h-20 opacity-16 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>

        {/* Bottom-left — float */}
        <svg style={{'--clover-duration':'10s','--clover-delay':'-1.5s','--clover-base-rotate':'25deg'} as React.CSSProperties}
          className="clover-float absolute bottom-10 left-8 w-24 h-24 opacity-18 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>

        {/* Bottom-right large — spin */}
        <svg style={{'--clover-duration':'20s','--clover-delay':'-10s'} as React.CSSProperties}
          className="clover-spin absolute -bottom-4 right-12 w-32 h-32 opacity-15 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>

        {/* Bottom-center tiny — drift */}
        <svg style={{'--clover-duration':'7s','--clover-delay':'-3.5s','--clover-base-rotate':'45deg'} as React.CSSProperties}
          className="clover-drift absolute bottom-1/3 left-1/3 w-12 h-12 opacity-13 text-primary" viewBox="0 0 120 120" fill="currentColor">
          <path d="M60 60 C60 40 40 20 30 30 C20 40 40 60 60 60Z M60 60 C80 60 100 40 90 30 C80 20 60 40 60 60Z M60 60 C60 80 80 100 90 90 C100 80 80 60 60 60Z M60 60 C40 60 20 80 30 90 C40 100 60 80 60 60Z M60 60 L60 95"/>
        </svg>
      </div>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left space-y-8">
              <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full text-primary animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Leaf className="h-4 w-4" />
                <span className="text-sm font-medium">专业的宠物疗愈品牌</span>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-5xl md:text-8xl font-bold brand-font text-primary leading-tight">
                  TailRoom
                </h1>
                <p className="text-2xl md:text-3xl brand-font-cn text-primary/80 tracking-widest">
                  让每一个毛孩子都被温柔以待
                </p>
              </div>
              
              <p className="text-lg text-foreground/70 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                在这里，我们不仅提供专业的宠物养育建议，更致力于构建一个温馨、疗愈的宠物守护空间。无论是健康、喂养还是心灵的陪伴，TailRoom 都在这里。
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  asChild
                  size="lg" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-lg healing-shadow-hover"
                >
                  <Link to="/spirit">
                    与 Spirit 交流 <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button 
                  asChild
                  variant="outline" 
                  size="lg"
                  className="border-primary/30 bg-background text-primary hover:bg-primary/5 rounded-full px-8 py-6 text-lg"
                >
                  <Link to="/knowledge-base">
                    疗愈知识库
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-[2rem] blur-2xl group-hover:bg-primary/10 transition-colors duration-500"></div>
                <div className="relative aspect-[4/5] w-full max-w-md rounded-[2rem] overflow-hidden border-8 border-white healing-shadow">
                  <img 
                    src="https://miaoda-img.cdn.bcebos.com/img/corpus/4320a23b27db49c49c16c3f932ea7092.jpg"
                    alt="可爱的宠物"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-sm border border-border/50">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-full">
                        <Sparkles className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">TailRoom Spirit</p>
                        <p className="text-xs text-foreground/60">您的宠物灵性伙伴</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card border-y border-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="flex justify-center mb-4 transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="bg-primary/10 p-4 rounded-full text-primary">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{stat.number}</div>
                <div className="text-sm text-foreground/60 tracking-wider font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground brand-font-cn tracking-widest">
              我们的愈见
            </h2>
            <div className="w-24 h-1 bg-primary/20 mx-auto rounded-full"></div>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              为每一个生命提供最专业的关怀，让养育成为一场疗愈之旅。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-500 border-border/30 bg-card/50 backdrop-blur-sm hover:-translate-y-2 rounded-[2rem] overflow-hidden">
                <CardHeader className="text-center pb-4 pt-10">
                  <div className="flex justify-center mb-6">
                    <div className={`${service.color} p-6 rounded-full group-hover:scale-110 transition-transform duration-500`}>
                      {service.icon}
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground tracking-wide group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center px-8 pb-10">
                  <CardDescription className="text-foreground/60 mb-8 leading-relaxed text-sm">
                    {service.description}
                  </CardDescription>
                  <Button 
                    asChild
                    variant="ghost" 
                    className="w-full rounded-2xl border border-transparent hover:border-primary/20 hover:bg-primary/5 text-primary transition-all duration-300 font-medium"
                  >
                    <Link to={service.link} className="flex items-center justify-center">
                      深入了解 <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-secondary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              主人们的温柔反馈
            </h2>
            <p className="text-lg text-foreground/60">
              听听在 TailRoom 发生的那些关于爱的故事
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/60 backdrop-blur-md border-white/50 shadow-xl shadow-primary/5 hover:shadow-2xl transition-all duration-500 rounded-3xl">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <CardTitle className="text-lg font-semibold text-foreground">
                        {testimonial.name}
                      </CardTitle>
                      <Badge variant="outline" className="mt-1 border-primary/20 text-primary/80 bg-primary/5">
                        {testimonial.pet}
                      </Badge>
                    </div>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-secondary fill-current" />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl"></div>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-10 relative">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold brand-font-cn tracking-widest leading-tight">
              开启一段疗愈之旅
            </h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed font-light">
              在 TailRoom，每一份守护都值得被铭记。
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
            <Button 
              asChild
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 rounded-full px-12 py-8 text-xl shadow-2xl transition-transform hover:scale-105 duration-300"
            >
              <Link to="/spirit">
                遇见 Spirit <MessageCircle className="ml-2 h-6 w-6" />
              </Link>
            </Button>
            <Button 
              asChild
              size="lg" 
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white/10 rounded-full px-12 py-8 text-xl backdrop-blur-sm"
            >
              <Link to="/health-consultation">
                健康守护
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
