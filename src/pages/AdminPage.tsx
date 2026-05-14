import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Users, CheckCircle, XCircle, Clock, MessageSquare, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/db/supabase';
import type { VolunteerApplication } from '@/types/types';
import { toast } from 'sonner';

type AppWithDetails = VolunteerApplication & {
  rescue_title?: string;
  rescue_location?: string;
};

const AdminPage = () => {
  const navigate = useNavigate();
  const { user, isAdmin, loading } = useAuth();
  const [applications, setApplications] = useState<AppWithDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('pending');
  const [reviewDialog, setReviewDialog] = useState<{ app: AppWithDetails; action: 'approved' | 'rejected' } | null>(null);
  const [reviewNote, setReviewNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) navigate('/');
  }, [user, isAdmin, loading]);

  useEffect(() => {
    if (isAdmin) loadApplications();
  }, [isAdmin, filterStatus]);

  const loadApplications = async () => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('volunteer_applications')
        .select('*, applicant:profiles!volunteer_applications_applicant_id_fkey(id, username, display_name, avatar_url)')
        .order('created_at', { ascending: false });
      if (filterStatus !== 'all') query = query.eq('status', filterStatus);
      const { data, error } = await query;
      if (error) throw error;

      // Enrich with rescue titles if we have any
      const apps = Array.isArray(data) ? data : [];
      if (apps.length > 0) {
        const rescueIds = [...new Set(apps.map(a => a.rescue_id))];
        const { data: rescues } = await supabase.from('stray_cat_rescue').select('id, title, location').in('id', rescueIds);
        const rescueMap: Record<string, { title: string; location: string }> = {};
        if (rescues) rescues.forEach(r => { rescueMap[r.id] = { title: r.title, location: r.location }; });
        setApplications(apps.map(a => ({
          ...a,
          rescue_title: rescueMap[a.rescue_id]?.title,
          rescue_location: rescueMap[a.rescue_id]?.location,
        })));
      } else {
        setApplications([]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReview = async () => {
    if (!reviewDialog || !user) return;
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('volunteer_applications').update({
        status: reviewDialog.action,
        reviewer_id: user.id,
        reviewed_at: new Date().toISOString(),
        review_note: reviewNote.trim() || null,
      }).eq('id', reviewDialog.app.id);
      if (error) throw error;
      toast.success(reviewDialog.action === 'approved' ? '已通过申请' : '已拒绝申请');
      setReviewDialog(null);
      setReviewNote('');
      loadApplications();
    } catch {
      toast.error('操作失败，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  const stats = {
    pending: applications.filter(a => a.status === 'pending').length,
    approved: applications.filter(a => a.status === 'approved').length,
    rejected: applications.filter(a => a.status === 'rejected').length,
  };

  const statusConfig = {
    pending: { label: '待审核', icon: Clock, color: 'bg-secondary/50 border-secondary text-secondary-foreground' },
    approved: { label: '已通过', icon: CheckCircle, color: 'bg-green-100/50 border-green-200 text-green-700' },
    rejected: { label: '未通过', icon: XCircle, color: 'bg-destructive/10 border-destructive/20 text-destructive' },
  };

  if (loading || !isAdmin) return null;

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-3 brand-font-cn">
            <div className="bg-primary/10 p-2.5 rounded-2xl">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            管理中心
          </h1>
          <p className="text-foreground/40 text-sm">审核义工申请，守护每一次善意的行动</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: '待审核', count: stats.pending, icon: Clock, color: 'text-foreground/60' },
            { label: '已通过', count: stats.approved, icon: CheckCircle, color: 'text-green-600' },
            { label: '未通过', count: stats.rejected, icon: XCircle, color: 'text-destructive/70' },
          ].map(({ label, count, icon: Icon, color }) => (
            <Card key={label} className="border-border/30 rounded-2xl text-center py-5 hover:shadow-lg transition-all h-full">
              <div className={`flex items-center justify-center gap-2 ${color}`}>
                <Icon className="h-4 w-4" />
                <span className="text-2xl font-bold brand-font">{count}</span>
              </div>
              <p className="text-xs text-foreground/40 mt-1">{label}</p>
            </Card>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap">
          {[
            { value: 'all', label: '全部' },
            { value: 'pending', label: '待审核' },
            { value: 'approved', label: '已通过' },
            { value: 'rejected', label: '未通过' },
          ].map(tab => (
            <button
              key={tab.value}
              onClick={() => setFilterStatus(tab.value)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all border ${filterStatus === tab.value ? 'bg-primary text-primary-foreground border-primary' : 'border-border/30 text-foreground/50 hover:border-primary/30 hover:text-primary'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Applications list */}
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => <div key={i} className="h-28 rounded-2xl bg-muted animate-pulse" />)}
          </div>
        ) : applications.length === 0 ? (
          <Card className="border-border/30 rounded-[2rem] p-12 text-center bg-accent/10">
            <Users className="h-10 w-10 text-primary/20 mx-auto mb-3" />
            <p className="text-foreground/40 text-sm">暂无{filterStatus !== 'all' ? statusConfig[filterStatus as keyof typeof statusConfig]?.label : ''}申请</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {applications.map(app => {
              const cfg = statusConfig[app.status as keyof typeof statusConfig];
              const StatusIcon = cfg?.icon || Clock;
              const appName = (app.applicant as any)?.display_name || (app.applicant as any)?.username || '用户';
              return (
                <Card key={app.id} className="border-border/30 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                      {/* Avatar */}
                      <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold shrink-0">
                        {appName.charAt(0).toUpperCase()}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <div>
                            <p className="font-bold text-foreground text-sm">{app.name}</p>
                            <p className="text-xs text-foreground/40">@{appName} · {app.phone}</p>
                          </div>
                          <Badge variant="outline" className={`text-[10px] font-normal border shrink-0 flex items-center gap-1 ${cfg?.color || ''}`}>
                            <StatusIcon className="h-3 w-3" />
                            {cfg?.label || app.status}
                          </Badge>
                        </div>

                        {app.rescue_title && (
                          <div className="flex items-center gap-1.5 text-xs text-foreground/50">
                            <MapPin className="h-3.5 w-3.5 text-primary/40" />
                            <span className="truncate">{app.rescue_title}</span>
                            {app.rescue_location && <span className="text-foreground/30">· {app.rescue_location}</span>}
                          </div>
                        )}

                        {app.availability && (
                          <p className="text-xs text-foreground/50 bg-accent/20 rounded-xl px-3 py-1.5">
                            可用时间：{app.availability}
                          </p>
                        )}

                        {app.motivation && (
                          <p className="text-xs text-foreground/60 leading-relaxed line-clamp-2">{app.motivation}</p>
                        )}

                        {app.review_note && (
                          <p className="text-xs text-foreground/40 italic">审核备注：{app.review_note}</p>
                        )}

                        <div className="flex items-center justify-between pt-2">
                          <span className="text-[10px] text-foreground/30">{new Date(app.created_at).toLocaleDateString('zh-CN')}</span>
                          {app.status === 'pending' && (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => { setReviewDialog({ app, action: 'rejected' }); setReviewNote(''); }}
                                className="h-8 px-3 text-xs rounded-xl border border-destructive/20 text-destructive hover:bg-destructive/10"
                              >
                                <XCircle className="h-3.5 w-3.5 mr-1" /> 拒绝
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => { setReviewDialog({ app, action: 'approved' }); setReviewNote(''); }}
                                className="h-8 px-3 text-xs rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground"
                              >
                                <CheckCircle className="h-3.5 w-3.5 mr-1" /> 通过
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Review confirm dialog */}
      <Dialog open={!!reviewDialog} onOpenChange={open => { if (!open) setReviewDialog(null); }}>
        <DialogContent className="max-w-[calc(100%-2rem)] md:max-w-md rounded-[2rem] border-border/30">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              {reviewDialog?.action === 'approved'
                ? <><CheckCircle className="h-5 w-5 text-green-600" /> 通过义工申请</>
                : <><XCircle className="h-5 w-5 text-destructive" /> 拒绝义工申请</>}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <p className="text-sm text-foreground/60">
              申请人：<span className="font-medium text-foreground">{reviewDialog?.app.name}</span>
            </p>
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-sm text-foreground/70 font-normal">
                <MessageSquare className="h-3.5 w-3.5 text-primary/50" /> 审核备注（选填）
              </label>
              <Textarea
                value={reviewNote}
                onChange={e => setReviewNote(e.target.value)}
                placeholder="可填写审核意见，将通知申请人"
                className="rounded-2xl border-border/40 px-4 py-3 min-h-[80px] leading-relaxed"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button variant="ghost" onClick={() => setReviewDialog(null)} className="flex-1 rounded-2xl border border-border/30">取消</Button>
              <Button
                onClick={handleReview}
                disabled={isSubmitting}
                className={`flex-1 rounded-2xl text-primary-foreground ${reviewDialog?.action === 'approved' ? 'bg-primary hover:bg-primary/90' : 'bg-destructive hover:bg-destructive/90'}`}
              >
                {isSubmitting ? '处理中...' : reviewDialog?.action === 'approved' ? '确认通过' : '确认拒绝'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminPage;
