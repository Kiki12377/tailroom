import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Leaf, Eye, EyeOff, User, Lock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const loginSchema = z.object({
  username: z.string().min(2, '用户名至少2个字符').regex(/^[a-zA-Z0-9_]+$/, '用户名只能包含字母、数字和下划线'),
  password: z.string().min(6, '密码至少6个字符'),
});

const registerSchema = z.object({
  username: z.string().min(2, '用户名至少2个字符').regex(/^[a-zA-Z0-9_]+$/, '用户名只能包含字母、数字和下划线'),
  displayName: z.string().min(1, '请输入昵称'),
  password: z.string().min(6, '密码至少6个字符'),
  confirmPassword: z.string().min(6, '请确认密码'),
  agreement: z.boolean().refine(v => v === true, '请阅读并同意用户协议'),
}).refine(d => d.password === d.confirmPassword, {
  message: '两次密码不一致',
  path: ['confirmPassword'],
});

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

const LoginPage = () => {
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const loginForm = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });
  const registerForm = useForm<RegisterForm>({ resolver: zodResolver(registerSchema), defaultValues: { agreement: false } });

  const onLogin = async (data: LoginForm) => {
    setIsLoading(true);
    try {
      await signIn(data.username, data.password);
      toast.success('登录成功，欢迎回到 TailRoom！');
      navigate('/');
    } catch (err: any) {
      toast.error(err.message || '登录失败，请检查用户名和密码');
    } finally {
      setIsLoading(false);
    }
  };

  const onRegister = async (data: RegisterForm) => {
    setIsLoading(true);
    try {
      await signUp(data.username, data.password, data.displayName);
      toast.success('注册成功，欢迎加入 TailRoom 疗愈大家庭！');
      navigate('/');
    } catch (err: any) {
      toast.error(err.message || '注册失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-md space-y-8">
        {/* Brand header */}
        <div className="text-center space-y-4">
          <Link to="/" className="inline-flex flex-col items-center gap-2 group">
            <div className="bg-primary/15 p-4 rounded-full group-hover:bg-primary/25 transition-colors">
              <Leaf className="h-10 w-10 text-primary" />
            </div>
            <span className="text-3xl font-bold brand-font text-primary">TailRoom</span>
            <span className="text-xs brand-font-cn text-primary/60 tracking-widest">宠物疗愈空间</span>
          </Link>
          <p className="text-foreground/50 text-sm">在这里，每一个生命都值得被温柔守护</p>
        </div>

        <Card className="border-border/30 shadow-2xl shadow-primary/5 rounded-[2rem] overflow-hidden">
          <CardContent className="p-8">
            <Tabs defaultValue="login" className="space-y-6">
              <TabsList className="grid grid-cols-2 bg-accent/20 rounded-2xl p-1 h-auto">
                <TabsTrigger value="login" className="rounded-xl py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-sm font-medium">
                  登录
                </TabsTrigger>
                <TabsTrigger value="register" className="rounded-xl py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-sm font-medium">
                  注册
                </TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login" className="animate-in fade-in duration-300">
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-5">
                    <FormField
                      control={loginForm.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/70 text-sm font-normal">用户名</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
                              <Input placeholder="请输入用户名" className="pl-10 h-12 rounded-2xl border-border/40 focus-visible:ring-primary/20" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={loginForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/70 text-sm font-normal">密码</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
                              <Input
                                type={showPwd ? 'text' : 'password'}
                                placeholder="请输入密码"
                                className="pl-10 pr-10 h-12 rounded-2xl border-border/40 focus-visible:ring-primary/20"
                                {...field}
                              />
                              <button
                                type="button"
                                onClick={() => setShowPwd(v => !v)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-primary transition-colors"
                              >
                                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl shadow-lg shadow-primary/15 font-medium transition-all active:scale-[0.98]"
                    >
                      {isLoading ? '登录中...' : '登录'}
                      {!isLoading && <Sparkles className="ml-2 h-4 w-4" />}
                    </Button>
                  </form>
                </Form>
              </TabsContent>

              {/* Register Tab */}
              <TabsContent value="register" className="animate-in fade-in duration-300">
                <Form {...registerForm}>
                  <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
                    <FormField
                      control={registerForm.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/70 text-sm font-normal">用户名</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
                              <Input placeholder="字母、数字或下划线" className="pl-10 h-12 rounded-2xl border-border/40 focus-visible:ring-primary/20" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="displayName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/70 text-sm font-normal">昵称</FormLabel>
                          <FormControl>
                            <Input placeholder="如何称呼您？" className="h-12 rounded-2xl border-border/40 focus-visible:ring-primary/20 px-4" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/70 text-sm font-normal">密码</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
                              <Input
                                type={showPwd ? 'text' : 'password'}
                                placeholder="至少6个字符"
                                className="pl-10 pr-10 h-12 rounded-2xl border-border/40 focus-visible:ring-primary/20"
                                {...field}
                              />
                              <button type="button" onClick={() => setShowPwd(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-primary transition-colors">
                                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="confirmPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/70 text-sm font-normal">确认密码</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
                              <Input
                                type={showConfirmPwd ? 'text' : 'password'}
                                placeholder="再次输入密码"
                                className="pl-10 pr-10 h-12 rounded-2xl border-border/40 focus-visible:ring-primary/20"
                                {...field}
                              />
                              <button type="button" onClick={() => setShowConfirmPwd(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-primary transition-colors">
                                {showConfirmPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="agreement"
                      render={({ field }) => (
                        <FormItem className="flex items-start space-x-3 space-y-0 pt-1">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} className="mt-0.5 border-primary/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                          </FormControl>
                          <div className="leading-tight">
                            <p className="text-xs text-foreground/50 leading-relaxed">
                              我已阅读并同意{' '}
                              <span className="text-primary cursor-pointer hover:underline">《用户协议》</span>
                              {' '}和{' '}
                              <span className="text-primary cursor-pointer hover:underline">《隐私政策》</span>
                            </p>
                            <FormMessage />
                          </div>
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl shadow-lg shadow-primary/15 font-medium transition-all active:scale-[0.98]"
                    >
                      {isLoading ? '注册中...' : '加入 TailRoom'}
                      {!isLoading && <Leaf className="ml-2 h-4 w-4" />}
                    </Button>
                  </form>
                </Form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-foreground/30">
          © {new Date().getFullYear()} TailRoom 宠物疗愈空间
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
