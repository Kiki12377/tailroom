import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Plus, Heart, MessageCircle, Share2, Filter, Users, PawPrint, Clock, Sparkles, Leaf } from 'lucide-react';
import { communityApi, petApi, userApi, commentApi } from '@/db/api';
import type { CommunityPost, PetProfile, User, PostComment } from '@/types/types';
import { useToast } from '@/hooks/use-toast';

const postFormSchema = z.object({
  title: z.string().min(1, '请输入感悟标题'),
  content: z.string().min(10, '感悟内容至少需要10个字'),
  category: z.string().min(1, '请选择分类'),
  pet_id: z.string().optional(),
  images: z.array(z.string().url()).optional(),
});

type PostFormData = z.infer<typeof postFormSchema>;

const categories = [
  { value: '日常分享', label: '日常分享', icon: '🍃' },
  { value: '训练经验', label: '默契共鸣', icon: '✨' },
  { value: '健康护理', label: '生命守护', icon: '🩹' },
  { value: '美食推荐', label: '自然营养', icon: '🍎' },
  { value: '萌宠秀场', label: '愈见瞬间', icon: '📸' },
  { value: '其他', label: '随笔感悟', icon: '💭' },
];

const PetCommunityPage = () => {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [pets, setPets] = useState<PetProfile[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedAuthor, setSelectedAuthor] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
  const [comments, setComments] = useState<Record<string, PostComment[]>>({});
  const [newComment, setNewComment] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const form = useForm<PostFormData>({
    resolver: zodResolver(postFormSchema),
    defaultValues: { title: '', content: '', category: '', pet_id: 'none', images: [] },
  });

  useEffect(() => { loadData(); }, [selectedCategory]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [postsData, petsData, usersData] = await Promise.all([
        communityApi.getPosts(selectedCategory === 'all' ? undefined : selectedCategory),
        petApi.getPetProfiles(),
        userApi.getUsers()
      ]);
      setPosts(postsData);
      setPets(petsData);
      setUsers(usersData);
    } catch (error) {
      console.error('加载失败:', error);
      toast({ title: '连接失败', description: '无法感知社区脉络。', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data: PostFormData) => {
    if (!selectedAuthor) {
      toast({ title: '身份未明', description: '请选择一位发布者。', variant: 'destructive' });
      return;
    }
    try {
      const postData = {
        title: data.title,
        content: data.content,
        category: data.category,
        pet_id: data.pet_id === 'none' ? undefined : data.pet_id,
        author_id: selectedAuthor,
        images: data.images || [],
      };
      await communityApi.createPost(postData);
      toast({ title: '分享成功', description: '您的愈见感悟已融入社区。' });
      setIsDialogOpen(false);
      form.reset();
      loadData();
    } catch (error) {
      console.error('发布失败:', error);
      toast({ title: '发布失败', description: '感悟未能传达。', variant: 'destructive' });
    }
  };

  const handleLike = async (postId: string) => {
    try {
      await communityApi.likePost(postId);
      setPosts(prev => prev.map(post => post.id === postId ? { ...post, likes_count: post.likes_count + 1 } : post));
    } catch (error) { console.error('点赞失败:', error); }
  };

  const toggleComments = async (postId: string) => {
    if (expandedComments.has(postId)) {
      setExpandedComments(prev => { const n = new Set(prev); n.delete(postId); return n; });
    } else {
      setExpandedComments(prev => new Set(prev).add(postId));
      if (!comments[postId]) {
        const d = await commentApi.getCommentsByPostId(postId);
        setComments(prev => ({ ...prev, [postId]: d }));
      }
    }
  };

  const handleAddComment = async (postId: string) => {
    const content = newComment[postId]?.trim();
    if (!content || !selectedAuthor) return;
    try {
      await commentApi.createComment({ post_id: postId, author_id: selectedAuthor, content });
      setNewComment(prev => ({ ...prev, [postId]: '' }));
      const d = await commentApi.getCommentsByPostId(postId);
      setComments(prev => ({ ...prev, [postId]: d }));
      setPosts(prev => prev.map(post => post.id === postId ? { ...post, comments_count: post.comments_count + 1 } : post));
    } catch (error) { console.error('评论失败:', error); }
  };

  const formatTimeAgo = (d: string) => {
    const diff = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
    if (diff < 1) return '刚刚';
    if (diff < 60) return `${diff}分钟前`;
    if (diff < 1440) return `${Math.floor(diff / 60)}小时前`;
    return new Date(d).toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-foreground/40 brand-font-cn">聆听社区心跳中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16 space-y-6">
          <div className="flex justify-center">
            <div className="bg-primary/10 p-5 rounded-full shadow-inner">
              <Users className="h-10 w-10 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground brand-font-cn tracking-widest">愈见互动社区</h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              分享生命中的温柔瞬间。在这里，每一个故事都是一份疗愈力量。
            </p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 rounded-full px-8 py-6 text-lg healing-shadow-hover mt-4">
                <Plus className="w-5 h-5 mr-2" /> 发布感悟
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl rounded-[2.5rem] border-border/30">
              <DialogHeader><DialogTitle className="brand-font-cn text-2xl text-primary">书写愈见瞬间</DialogTitle></DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-foreground/40">书写者 *</label>
                      <Select value={selectedAuthor} onValueChange={setSelectedAuthor}>
                        <SelectTrigger className="rounded-xl border-border/40 h-12">
                          <SelectValue placeholder="你是哪位守护者？" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          {users.map(u => <SelectItem key={u.id} value={u.id}>{u.real_name || u.username}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <FormField control={form.control} name="title" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">感悟标题 *</FormLabel>
                        <FormControl><Input placeholder="为这段瞬间起个名字" className="rounded-xl border-border/40 h-12" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="category" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">分类 *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger className="rounded-xl border-border/40 h-12"><SelectValue placeholder="属于哪种情感？" /></SelectTrigger></FormControl>
                          <SelectContent className="rounded-xl">
                            {categories.map(c => <SelectItem key={c.value} value={c.value}>{c.icon} {c.label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="content" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">内容 *</FormLabel>
                        <FormControl><Textarea placeholder="分享那些不需要言语的默契..." className="min-h-[160px] rounded-2xl border-border/40 p-4" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <div className="flex justify-end gap-3 pt-4 border-t border-border/10">
                    <Button type="button" variant="ghost" className="rounded-xl" onClick={() => setIsDialogOpen(false)}>取消</Button>
                    <Button type="submit" className="bg-primary hover:bg-primary/90 rounded-xl px-8 h-12">发布</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex items-center gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
          <Button variant="ghost" onClick={() => setSelectedCategory('all')} className={`rounded-full px-6 border ${selectedCategory === 'all' ? 'bg-primary text-primary-foreground border-primary' : 'border-border/30'}`}>全部</Button>
          {categories.map(c => (
            <Button key={c.value} variant="ghost" onClick={() => setSelectedCategory(c.value)} className={`rounded-full px-6 border whitespace-nowrap ${selectedCategory === c.value ? 'bg-primary text-primary-foreground border-primary' : 'border-border/30'}`}>
              {c.icon} {c.label}
            </Button>
          ))}
        </div>

        <div className="space-y-12">
          {posts.map((post) => (
            <Card key={post.id} className="shadow-2xl shadow-primary/5 border-border/30 bg-card rounded-[2.5rem] overflow-hidden">
              <CardHeader className="p-8 border-b border-border/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      <AvatarImage src={post.author?.avatar_url} />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">{post.author?.username?.[0]}</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground">{post.author?.real_name || post.author?.username}</span>
                        {post.pet && <Badge variant="outline" className="text-[10px] border-primary/20 text-primary bg-primary/5 rounded-full">{post.pet.species === 'cat' ? '🐱' : '🐶'} {post.pet.name}</Badge>}
                      </div>
                      <div className="flex items-center text-[10px] font-bold text-foreground/30 uppercase tracking-widest gap-2">
                        <Clock className="w-3 h-3" /> {formatTimeAgo(post.created_at)}
                      </div>
                    </div>
                  </div>
                  <Badge variant="ghost" className="bg-accent/30 text-primary/60 text-[10px] rounded-lg px-3">{post.category}</Badge>
                </div>
              </CardHeader>
              
              <CardContent className="p-10 space-y-8">
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-foreground">{post.title}</h2>
                  <p className="text-foreground/70 leading-relaxed italic">{post.content}</p>
                </div>

                {post.images && post.images.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {post.images.map((img, i) => (
                      <div key={i} className="aspect-[16/10] rounded-3xl overflow-hidden shadow-inner bg-accent/5">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-8 pt-6 border-t border-border/10">
                  <button onClick={() => handleLike(post.id)} className="flex items-center gap-2 text-foreground/40 hover:text-destructive transition-colors group">
                    <div className="p-2 rounded-full group-hover:bg-destructive/5"><Heart className={`w-5 h-5 ${post.likes_count > 0 ? 'fill-destructive text-destructive' : ''}`} /></div>
                    <span className="text-sm font-bold">{post.likes_count}</span>
                  </button>
                  <button onClick={() => toggleComments(post.id)} className="flex items-center gap-2 text-foreground/40 hover:text-primary transition-colors group">
                    <div className="p-2 rounded-full group-hover:bg-primary/5"><MessageCircle className="w-5 h-5" /></div>
                    <span className="text-sm font-bold">{post.comments_count}</span>
                  </button>
                  <button className="flex items-center gap-2 text-foreground/40 hover:text-primary transition-colors group ml-auto">
                    <Share2 className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">分享共鸣</span>
                  </button>
                </div>

                {expandedComments.has(post.id) && (
                  <div className="pt-8 space-y-6 animate-in slide-in-from-top-4 duration-500">
                    <div className="flex gap-4">
                      <Input placeholder="书写你的共鸣..." value={newComment[post.id] || ''} onChange={e => setNewComment(p => ({ ...p, [post.id]: e.target.value }))} className="rounded-2xl border-border/40 h-12 bg-white" />
                      <Button onClick={() => handleAddComment(post.id)} disabled={!newComment[post.id]?.trim() || !selectedAuthor} className="bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-xl px-6">回应</Button>
                    </div>
                    <div className="space-y-4">
                      {comments[post.id]?.map(c => (
                        <div key={c.id} className="flex gap-4 p-4 bg-accent/5 rounded-2xl border border-primary/5">
                          <Avatar className="h-8 w-8"><AvatarFallback className="text-[10px]">{c.author?.username?.[0]}</AvatarFallback></Avatar>
                          <div className="flex-1 space-y-1">
                            <div className="flex justify-between items-center"><span className="text-xs font-bold text-foreground/60">{c.author?.real_name || c.author?.username}</span><span className="text-[10px] text-foreground/30">{formatTimeAgo(c.created_at)}</span></div>
                            <p className="text-sm text-foreground/70">{c.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PetCommunityPage;
