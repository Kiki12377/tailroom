import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Leaf, User, PawPrint, Heart, Edit2, LogOut, MapPin, Calendar, Sparkles, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/db/supabase';
import type { VolunteerApplication } from '@/types/types';
import { toast } from 'sonner';

interface PetSummary {
  id: string;
  name: string;
  species: string;
  breed?: string;
  photo_url?: string;
  birth_date?: string;
}

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, profile, signOut, refreshProfile } = useAuth();
  const [pets, setPets] = useState<PetSummary[]>([]);
  const [applications, setApplications] = useState<VolunteerApplication[]>([]);
  const [postCount, setPostCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ display_name: '', bio: '' });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const [petsRes, appsRes, postsRes] = await Promise.all([
        supabase.from('pet_profiles').select('id, name, species, breed, photo_url, birth_date').eq('owner_id', user.id).order('created_at', { ascending: false }).limit(6),
        supabase.from('volunteer_applications').select('*').eq('applicant_id', user.id).order('created_at', { ascending: false }),
        supabase.from('community_posts').select('id', { count: 'exact', head: true }).eq('author_id', user.id),
      ]);
      if (petsRes.data) setPets(petsRes.data);
      if (appsRes.data) setApplications(appsRes.data as VolunteerApplication[]);
      setPostCount(postsRes.count ?? 0);
    } catch (err) {
      console.error('Failed to load profile data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditOpen = () => {
    setEditForm({ display_name: profile?.display_name || '', bio: profile?.bio || '' });
    setIsEditing(true);
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      const { error } = await supabase.from('profiles').update({
        display_name: editForm.display_name || null,
        bio: editForm.bio || null,
        updated_at: new Date().toISOString(),
      }).eq('id', user.id);
      if (error) throw error;
      await refreshProfile();
      setIsEditing(false);
      toast.success('个人资料已更新');
    } catch {
      toast.error('保存失败，请稍后重试');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success('已安全退出 🌿');
    navigate('/');
  };

  const getAppStatusConfig = (status: string) => {
    switch (status) {
      case 'approved': return { label: '已通过', icon: CheckCircle, color: 'bg-green-100/50 border-green-200 text-green-700' };
      case 'rejected': return { label: '未通过', icon: XCircle, color: 'bg-destructive/10 border-destructive/20 text-destructive' };
      default: return { label: '待审核', icon: Clock, color: 'bg-secondary/50 border-secondary text-secondary-foreground' };
    }
  };

  const displayName = profile?.display_name || profile?.username || '守护者';
  const joinDate = profile?.created_at ? new Date(profile.created_at).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' }) : '';

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Profile Hero */}
        <Card className="border-border/30 shadow-2xl shadow-primary/5 rounded-[2.5rem] overflow-hidden">
          <div className="bg-gradient-to-br from-primary/15 via-accent/20 to-secondary/10 p-10">
            <div className="flex flex-col md:flex-row md:items-end gap-6">
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className="w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-4xl font-bold shadow-xl shadow-primary/20 border-4 border-white">
                  {profile?.avatar_url
                    ? <img src={profile.avatar_url} alt={displayName} className="w-full h-full rounded-full object-cover" />
                    : displayName.charAt(0).toUpperCase()}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm">
                  <Leaf className="h-4 w-4 text-primary" />
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0 space-y-2">
                <h1 className="text-2xl font-bold text-foreground brand-font-cn text-balance">{displayName}</h1>
                <p className="text-sm text-foreground/50">@{profile?.username || user.email?.replace('@miaoda.com', '')}</p>
                {profile?.bio && <p className="text-sm text-foreground/60 max-w-md text-pretty">{profile.bio}</p>}
                <div className="flex items-center gap-1 text-xs text-foreground/40">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{joinDate} 加入 TailRoom</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 shrink-0">
                <Button variant="ghost" size="sm" onClick={handleEditOpen} className="rounded-xl border border-primary/20 text-primary hover:bg-primary/10">
                  <Edit2 className="h-4 w-4 mr-1.5" /> 编辑资料
                </Button>
                <Button variant="ghost" size="sm" onClick={handleSignOut} className="rounded-xl border border-border/30 text-foreground/50 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20">
                  <LogOut className="h-4 w-4 mr-1.5" /> 退出
                </Button>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-3 divide-x divide-border/30 bg-card">
            {[
              { label: '守护宠物', value: pets.length, icon: PawPrint },
              { label: '社区分享', value: postCount, icon: Heart },
              { label: '义工申请', value: applications.length, icon: Sparkles },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="py-5 text-center space-y-1">
                <div className="flex items-center justify-center gap-1.5">
                  <Icon className="h-4 w-4 text-primary/50" />
                  <span className="text-2xl font-bold text-foreground brand-font">{isLoading ? '—' : value}</span>
                </div>
                <p className="text-xs text-foreground/40">{label}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Pets */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <PawPrint className="h-5 w-5 text-primary/60" /> 我的宠物档案
            </h2>
            <Button asChild size="sm" variant="ghost" className="rounded-xl border border-primary/20 text-primary hover:bg-primary/10">
              <Link to="/pet-profile">查看全部</Link>
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1,2,3].map(i => <div key={i} className="h-28 rounded-2xl bg-muted animate-pulse" />)}
            </div>
          ) : pets.length === 0 ? (
            <Card className="border-border/30 rounded-[2rem] p-8 text-center bg-accent/10">
              <PawPrint className="h-10 w-10 text-primary/20 mx-auto mb-3" />
              <p className="text-foreground/50 text-sm">还没有宠物档案</p>
              <Button asChild size="sm" className="mt-4 rounded-xl bg-primary text-primary-foreground">
                <Link to="/pet-profile">添加宠物</Link>
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {pets.map(pet => (
                <Card key={pet.id} className="border-border/30 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full flex flex-col">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-accent/20">
                    {pet.photo_url
                      ? <img src={pet.photo_url} alt={pet.name} className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-4xl">{pet.species === 'cat' ? '🐱' : '🐕'}</div>}
                  </div>
                  <CardContent className="p-4 flex-1">
                    <p className="font-bold text-foreground text-sm">{pet.name}</p>
                    <p className="text-xs text-foreground/40 mt-0.5">{pet.breed || (pet.species === 'cat' ? '猫咪' : '狗狗')}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* Volunteer Applications */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary/60" /> 我的义工申请
            </h2>
            <Button asChild size="sm" variant="ghost" className="rounded-xl border border-primary/20 text-primary hover:bg-primary/10">
              <Link to="/stray-cat-rescue">愈见救助</Link>
            </Button>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[1,2].map(i => <div key={i} className="h-20 rounded-2xl bg-muted animate-pulse" />)}
            </div>
          ) : applications.length === 0 ? (
            <Card className="border-border/30 rounded-[2rem] p-8 text-center bg-accent/10">
              <Heart className="h-10 w-10 text-primary/20 mx-auto mb-3" />
              <p className="text-foreground/50 text-sm">还没有义工申请记录</p>
              <Button asChild size="sm" className="mt-4 rounded-xl bg-primary text-primary-foreground">
                <Link to="/stray-cat-rescue">前往参与救助</Link>
              </Button>
            </Card>
          ) : (
            <div className="space-y-3">
              {applications.map(app => {
                const cfg = getAppStatusConfig(app.status);
                const StatusIcon = cfg.icon;
                return (
                  <Card key={app.id} className="border-border/30 rounded-2xl p-5 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-primary/60" />
                      </div>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-bold text-foreground truncate">义工申请 #{app.id.slice(-6)}</p>
                          <Badge variant="outline" className={`text-[10px] font-normal border ${cfg.color} flex items-center gap-1`}>
                            <StatusIcon className="h-3 w-3" />
                            {cfg.label}
                          </Badge>
                        </div>
                        <p className="text-xs text-foreground/40">
                          申请时间：{new Date(app.created_at).toLocaleDateString('zh-CN')}
                        </p>
                        {app.review_note && (
                          <p className="text-xs text-foreground/50 bg-accent/20 rounded-xl px-3 py-2 mt-2 leading-relaxed">
                            审核备注：{app.review_note}
                          </p>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Edit Profile Dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="max-w-[calc(100%-2rem)] md:max-w-lg rounded-[2rem] border-border/30">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <User className="h-5 w-5 text-primary/60" /> 编辑个人资料
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-5 pt-2">
            <div className="space-y-1.5">
              <label className="text-sm text-foreground/70 font-normal">昵称</label>
              <Input
                value={editForm.display_name}
                onChange={e => setEditForm(f => ({ ...f, display_name: e.target.value }))}
                placeholder="如何称呼您？"
                className="rounded-2xl border-border/40 focus-visible:ring-primary/20 h-11 px-4"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm text-foreground/70 font-normal">个人简介</label>
              <Textarea
                value={editForm.bio}
                onChange={e => setEditForm(f => ({ ...f, bio: e.target.value }))}
                placeholder="分享您与宠物的故事..."
                className="rounded-2xl border-border/40 focus-visible:ring-primary/20 min-h-[100px] px-4 py-3 leading-relaxed"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button variant="ghost" onClick={() => setIsEditing(false)} className="flex-1 rounded-2xl border border-border/30">取消</Button>
              <Button onClick={handleSaveProfile} disabled={isSaving} className="flex-1 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground">
                {isSaving ? '保存中...' : '保存'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProfilePage;
