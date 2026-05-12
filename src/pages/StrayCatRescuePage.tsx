import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Plus, Heart, MapPin, Phone, AlertTriangle, Clock, Building, CheckCircle, XCircle, Sparkles, Leaf, Users } from 'lucide-react';
import { rescueApi } from '@/db/api';
import { supabase } from '@/db/supabase';
import type { StrayCatRescue, VolunteerApplication, VolunteerApplicationForm } from '@/types/types';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const rescueFormSchema = z.object({
  title: z.string().min(1, '请输入信息标题'),
  description: z.string().min(10, '描述至少需要10个字符'),
  location: z.string().min(1, '请输入发现位置'),
  cat_count: z.number().min(1, '猫咪数量至少为1'),
  urgency_level: z.enum(['low', 'medium', 'high', 'urgent'], { required_error: '请选择紧急程度' }),
  contact_phone: z.string().min(1, '请输入联系电话'),
});

const volunteerFormSchema = z.object({
  name: z.string().min(1, '请输入您的姓名'),
  phone: z.string().min(7, '请输入有效联系电话'),
  availability: z.string().optional(),
  experience: z.string().optional(),
  motivation: z.string().optional(),
});

type RescueFormData = z.infer<typeof rescueFormSchema>;
type VolunteerFormData = z.infer<typeof volunteerFormSchema>;

const urgencyLevels = [
  { value: 'low', label: '平稳', color: 'bg-primary/20 text-primary' },
  { value: 'medium', label: '关注', color: 'bg-secondary/40 text-secondary-foreground' },
  { value: 'high', label: '紧迫', color: 'bg-accent-foreground/20 text-accent-foreground' },
  { value: 'urgent', label: '极度紧急', color: 'bg-destructive/10 text-destructive' },
];

const statusOptions = [
  { value: 'pending', label: '待守护', icon: Clock },
  { value: 'in_progress', label: '救助中', icon: Heart },
  { value: 'rescued', label: '已获救', icon: CheckCircle },
  { value: 'closed', label: '已结案', icon: XCircle },
];

const StrayCatRescuePage = () => {
  const [rescues, setRescues] = useState<StrayCatRescue[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [volunteerDialogRescue, setVolunteerDialogRescue] = useState<StrayCatRescue | null>(null);
  const [appCounts, setAppCounts] = useState<Record<string, number>>({});
  const [myAppliedIds, setMyAppliedIds] = useState<Set<string>>(new Set());
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const form = useForm<RescueFormData>({
    resolver: zodResolver(rescueFormSchema),
    defaultValues: { title: '', description: '', location: '', cat_count: 1, urgency_level: 'medium', contact_phone: '' },
  });

  const volunteerForm = useForm<VolunteerFormData>({
    resolver: zodResolver(volunteerFormSchema),
    defaultValues: { name: profile?.display_name || '', phone: '', availability: '', experience: '', motivation: '' },
  });

  useEffect(() => { loadData(); }, [selectedStatus]);
  useEffect(() => { if (user) loadMyApplications(); }, [user]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const r = await rescueApi.getRescueReports(selectedStatus === 'all' ? undefined : selectedStatus);
      setRescues(r);
      if (r.length > 0) await loadAppCounts(r.map(rr => rr.id));
    } catch (error) { console.error(error); } finally { setIsLoading(false); }
  };

  const loadAppCounts = async (rescueIds: string[]) => {
    const { data } = await supabase
      .from('volunteer_applications')
      .select('rescue_id')
      .in('rescue_id', rescueIds);
    if (!data) return;
    const counts: Record<string, number> = {};
    data.forEach(row => { counts[row.rescue_id] = (counts[row.rescue_id] || 0) + 1; });
    setAppCounts(counts);
  };

  const loadMyApplications = async () => {
    if (!user) return;
    const { data } = await supabase.from('volunteer_applications').select('rescue_id').eq('applicant_id', user.id);
    if (data) setMyAppliedIds(new Set(data.map(a => a.rescue_id)));
  };

  const onSubmit = async (data: RescueFormData) => {
    if (!user) { navigate('/login'); return; }
    try {
      await rescueApi.createRescueReport({ ...data, reporter_id: user.id, photos: [] });
      toast.success('上报成功，每一个声音都将被听到。');
      setIsDialogOpen(false);
      form.reset();
      loadData();
    } catch (error) { console.error(error); toast.error('上报失败，请稍后重试'); }
  };

  const onVolunteerSubmit = async (data: VolunteerFormData) => {
    if (!user || !volunteerDialogRescue) { navigate('/login'); return; }
    try {
      await supabase.from('volunteer_applications').insert([{
        applicant_id: user.id,
        rescue_id: volunteerDialogRescue.id,
        name: data.name,
        phone: data.phone,
        availability: data.availability || null,
        experience: data.experience || null,
        motivation: data.motivation || null,
      }]);
      toast.success('义工申请已提交，感谢您的守护之心 🌿');
      setMyAppliedIds(prev => new Set(prev).add(volunteerDialogRescue.id));
      setAppCounts(prev => ({ ...prev, [volunteerDialogRescue.id]: (prev[volunteerDialogRescue.id] || 0) + 1 }));
      setVolunteerDialogRescue(null);
      volunteerForm.reset();
    } catch (error: any) {
      if (error?.code === '23505') toast.error('您已申请过该救助案例');
      else toast.error('申请失败，请稍后重试');
    }
  };

  const formatTimeAgo = (d: string) => {
    const diff = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
    if (diff < 60) return `${diff}分钟前发现`;
    if (diff < 1440) return `${Math.floor(diff / 60)}小时前发现`;
    return new Date(d).toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-foreground/40 brand-font-cn">感应生命呼救中...</p>
        </div>
      </div>
    );
  }

  return (
    <>
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16 space-y-6">
          <div className="flex justify-center">
            <div className="bg-primary/10 p-5 rounded-full shadow-inner">
              <AlertTriangle className="h-10 w-10 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground brand-font-cn tracking-widest">流浪猫愈见救助</h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              在这个冰冷的城市角落，让每一个孤单的小生命都能找到通往温暖的路径。
            </p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 rounded-full px-8 py-6 text-lg healing-shadow-hover mt-4">
                <Plus className="w-5 h-5 mr-2" /> 发布求救信号
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[calc(100%-2rem)] md:max-w-2xl rounded-[2.5rem] border-border/30">
              <DialogHeader><DialogTitle className="brand-font-cn text-2xl text-primary">传递生命微光</DialogTitle></DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="title" render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">信号标题 *</FormLabel>
                        <FormControl><Input placeholder="简洁描述当下的情况" className="rounded-xl border-border/40 h-12 px-4" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="location" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">地理坐标 *</FormLabel>
                        <FormControl><Input placeholder="它的具体位置" className="rounded-xl border-border/40 h-12 px-4" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="contact_phone" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">联系方式 *</FormLabel>
                        <FormControl><Input placeholder="方便救助者联系您" className="rounded-xl border-border/40 h-12 px-4" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="urgency_level" render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">紧急程度 *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger className="rounded-xl border-border/40 h-12"><SelectValue placeholder="感知当前的急迫度" /></SelectTrigger></FormControl>
                          <SelectContent className="rounded-xl">
                            {urgencyLevels.map(l => <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="description" render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">详细诉说 *</FormLabel>
                        <FormControl><Textarea placeholder="描述它的状态、环境及您的观察..." className="min-h-[120px] rounded-2xl border-border/40 p-4" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <div className="flex justify-end gap-3 pt-4 border-t border-border/10">
                    <Button type="button" variant="ghost" className="rounded-xl" onClick={() => setIsDialogOpen(false)}>取消</Button>
                    <Button type="submit" className="bg-primary hover:bg-primary/90 rounded-xl px-8 h-12">发出信号</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="mb-12 border-border/30 bg-card rounded-[2rem] p-8 shadow-xl shadow-primary/5">
          <div className="flex flex-wrap gap-8 items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="text-xs font-bold text-foreground/40 uppercase tracking-widest">筛选状态:</span>
              <div className="flex gap-2">
                <Button variant="ghost" onClick={() => setSelectedStatus('all')} className={`rounded-full px-4 h-8 text-[10px] border ${selectedStatus === 'all' ? 'bg-primary text-primary-foreground border-primary' : 'border-border/30'}`}>全部</Button>
                {statusOptions.map(s => (
                  <Button key={s.value} variant="ghost" onClick={() => setSelectedStatus(s.value)} className={`rounded-full px-4 h-8 text-[10px] border ${selectedStatus === s.value ? 'bg-primary text-primary-foreground border-primary' : 'border-border/30'}`}>{s.label}</Button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 bg-accent/20 px-4 py-2 rounded-xl">
              <Building className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold text-primary">已联结 12 家公益疗愈机构</span>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-8">
          {rescues.map((rescue) => (
            <Card key={rescue.id} className="shadow-2xl shadow-primary/5 border-border/30 bg-card rounded-[2.5rem] overflow-hidden group hover:border-primary/20 transition-all duration-500">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-72 bg-accent/5 relative overflow-hidden flex items-center justify-center min-h-[240px]">
                  {rescue.photos?.[0] ? (
                    <img src={rescue.photos[0]} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <Leaf className="w-12 h-12 text-primary/10" />
                  )}
                  <div className="absolute top-6 left-6">
                    <Badge className={urgencyLevels.find(l => l.value === rescue.urgency_level)?.color + ' rounded-full px-3 py-1 shadow-sm'}>
                      {urgencyLevels.find(l => l.value === rescue.urgency_level)?.label}
                    </Badge>
                  </div>
                </div>
                <CardContent className="flex-1 p-10 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-foreground/30 uppercase tracking-widest">
                        <Clock className="w-3 h-3" /> {formatTimeAgo(rescue.created_at)}
                      </div>
                      <Badge variant="ghost" className="bg-primary/5 text-primary rounded-full px-3 flex items-center gap-1.5">
                        {(() => { const S = statusOptions.find(o => o.value === rescue.status); return S ? <><S.icon className="w-3 h-3" /> {S.label}</> : null; })()}
                      </Badge>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground leading-snug">{rescue.title}</h2>
                    <p className="text-foreground/60 text-sm leading-relaxed italic line-clamp-2">{rescue.description}</p>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-border/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-6 flex-wrap">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary opacity-30" />
                        <span className="text-xs font-bold text-foreground/50 tracking-wide">{rescue.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-primary opacity-30" />
                        <span className="text-xs font-bold text-foreground/50 tracking-wide">{rescue.contact_phone}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-primary opacity-30" />
                        <span className="text-xs text-foreground/40">{appCounts[rescue.id] || 0} 位义工申请</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => {
                        if (!user) { navigate('/login'); return; }
                        volunteerForm.reset({ name: profile?.display_name || '', phone: '', availability: '', experience: '', motivation: '' });
                        setVolunteerDialogRescue(rescue);
                      }}
                      disabled={myAppliedIds.has(rescue.id)}
                      className={`rounded-xl px-5 h-9 font-medium text-sm ${myAppliedIds.has(rescue.id) ? 'bg-primary/20 text-primary cursor-not-allowed' : 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm'}`}
                    >
                      {myAppliedIds.has(rescue.id) ? <><CheckCircle className="mr-1.5 h-3.5 w-3.5" /> 已申请</> : <><Heart className="mr-1.5 h-3.5 w-3.5" /> 申请义工</>}
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-20 p-12 bg-primary text-primary-foreground rounded-[3rem] text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12"><Heart className="w-32 h-32" /></div>
          <div className="relative space-y-6">
            <h3 className="text-3xl font-bold brand-font-cn">加入愈见守护圈</h3>
            <p className="text-primary-foreground/70 max-w-xl mx-auto">即使只是一次转发、一碗清水，也是生命最卑微但最真挚的渴望。在 TailRoom，让爱不再缺席。</p>
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-10 h-14 text-lg">联络公益组织</Button>
          </div>
        </div>
      </div>
    </div>

      {/* Volunteer Application Dialog */}
      <Dialog open={!!volunteerDialogRescue} onOpenChange={open => { if (!open) setVolunteerDialogRescue(null); }}>
        <DialogContent className="max-w-[calc(100%-2rem)] md:max-w-lg rounded-[2rem] border-border/30">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground brand-font-cn text-xl">
              <Heart className="h-5 w-5 text-primary/60" /> 申请义工守护
            </DialogTitle>
            {volunteerDialogRescue && (
              <p className="text-sm text-foreground/50 mt-1 text-pretty">为「{volunteerDialogRescue.title}」贡献您的力量</p>
            )}
          </DialogHeader>
          <Form {...volunteerForm}>
            <form onSubmit={volunteerForm.handleSubmit(onVolunteerSubmit)} className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={volunteerForm.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-normal text-foreground/70">姓名 *</FormLabel>
                    <FormControl><Input placeholder="您的真实姓名" className="rounded-2xl h-11 border-border/40 px-4" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={volunteerForm.control} name="phone" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-normal text-foreground/70">联系电话 *</FormLabel>
                    <FormControl><Input placeholder="方便联系您" className="rounded-2xl h-11 border-border/40 px-4" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <FormField control={volunteerForm.control} name="availability" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-normal text-foreground/70">可用时间</FormLabel>
                  <FormControl><Input placeholder="如：周末全天、工作日晚间" className="rounded-2xl h-11 border-border/40 px-4" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={volunteerForm.control} name="experience" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-normal text-foreground/70">相关经验</FormLabel>
                  <FormControl><Textarea placeholder="有无救助经验、养猫经历等..." className="rounded-2xl border-border/40 min-h-[80px] px-4 py-3 leading-relaxed" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={volunteerForm.control} name="motivation" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-normal text-foreground/70">申请原因</FormLabel>
                  <FormControl><Textarea placeholder="分享您想参与的原因..." className="rounded-2xl border-border/40 min-h-[80px] px-4 py-3 leading-relaxed" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="flex gap-3 pt-2">
                <Button type="button" variant="ghost" onClick={() => setVolunteerDialogRescue(null)} className="flex-1 rounded-2xl border border-border/30">取消</Button>
                <Button type="submit" className="flex-1 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground">
                  提交申请 <Sparkles className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default StrayCatRescuePage;
