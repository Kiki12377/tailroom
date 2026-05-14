import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Plus, Heart, Calendar, Weight, Palette, Shield, Edit, Trash2, AlertTriangle, Leaf, Sparkles, User as UserIcon } from 'lucide-react';
import { petApi, userApi } from '@/db/api';
import type { PetProfile, User } from '@/types/types';
import { useToast } from '@/hooks/use-toast';

const petFormSchema = z.object({
  name: z.string().min(1, '请输入毛孩子姓名'),
  species: z.enum(['cat', 'dog'], { required_error: '请选择生命物种' }),
  breed: z.string().optional(),
  gender: z.enum(['male', 'female', 'unknown']).optional(),
  birth_date: z.string().optional(),
  weight: z.number().positive().optional(),
  color: z.string().optional(),
  photo_url: z.string().url().optional().or(z.literal('')),
  microchip_id: z.string().optional(),
});

type PetFormData = z.infer<typeof petFormSchema>;

const PetProfilePage = () => {
  const [pets, setPets] = useState<PetProfile[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedOwner, setSelectedOwner] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPet, setEditingPet] = useState<PetProfile | null>(null);
  const { toast } = useToast();

  const form = useForm<PetFormData>({
    resolver: zodResolver(petFormSchema),
    defaultValues: {
      name: '',
      species: 'cat',
      breed: '',
      gender: 'unknown',
      birth_date: '',
      weight: undefined,
      color: '',
      photo_url: '',
      microchip_id: '',
    },
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [petsData, usersData] = await Promise.all([
        petApi.getPetProfiles(),
        userApi.getUsers()
      ]);
      setPets(petsData);
      setUsers(usersData);
    } catch (error) {
      console.error('加载数据失败:', error);
      toast({
        title: '感知失败',
        description: '无法加载生命档案数据，请稍后重试。',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data: PetFormData) => {
    if (!selectedOwner) {
      toast({
        title: '请选择守护者',
        description: '每一个小生命都需要一位温柔的守护者。',
        variant: 'destructive',
      });
      return;
    }

    try {
      if (data.microchip_id) {
        const exists = await petApi.checkMicrochipId(data.microchip_id);
        if (exists && (!editingPet || editingPet.microchip_id !== data.microchip_id)) {
          toast({
            title: '档案冲突',
            description: '该身份标识已存在于其他生命档案中。',
            variant: 'destructive',
          });
          return;
        }
      }

      const petData = {
        name: data.name,
        species: data.species,
        breed: data.breed,
        gender: data.gender,
        birth_date: data.birth_date,
        weight: data.weight || undefined,
        color: data.color,
        photo_url: data.photo_url,
        microchip_id: data.microchip_id,
        owner_id: selectedOwner,
      };

      if (editingPet) {
        await petApi.updatePet(editingPet.id, petData);
        toast({ title: '愈见更新', description: '生命档案已成功更新。' });
      } else {
        await petApi.createPet(petData);
        toast({ title: '契约建立', description: '新的生命档案已建立，守护契约已达成。' });
      }

      setIsDialogOpen(false);
      setEditingPet(null);
      form.reset();
      setSelectedOwner('');
      loadData();
    } catch (error) {
      console.error('保存失败:', error);
      toast({
        title: '保存失败',
        description: '无法建立档案，请检查连接。',
        variant: 'destructive',
      });
    }
  };

  const handleEdit = (pet: PetProfile) => {
    setEditingPet(pet);
    setSelectedOwner(pet.owner_id);
    form.reset({
      name: pet.name,
      species: pet.species,
      breed: pet.breed || '',
      gender: pet.gender || 'unknown',
      birth_date: pet.birth_date || '',
      weight: pet.weight || undefined,
      color: pet.color || '',
      photo_url: pet.photo_url || '',
      microchip_id: pet.microchip_id || '',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (petId: string) => {
    if (!confirm('契约一旦建立，不建议轻易断开。确定要注销这个生命档案吗？')) {
      return;
    }

    try {
      await petApi.deletePet(petId);
      toast({ title: '契约终结', description: '生命档案已从 TailRoom 移出。' });
      loadData();
    } catch (error) {
      console.error('删除失败:', error);
      toast({ title: '操作失败', description: '无法移除档案，请稍后重试。', variant: 'destructive' });
    }
  };

  const getSpeciesIcon = (species: string) => species === 'cat' ? '🐱' : '🐶';

  const calculateAge = (birthDate?: string) => {
    if (!birthDate) return '岁月初现';
    const birth = new Date(birthDate);
    const now = new Date();
    const ageInMonths = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
    return ageInMonths < 12 ? `${ageInMonths}个月` : `${Math.floor(ageInMonths / 12)}岁`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-foreground/40 brand-font-cn tracking-widest">感知生命连接中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="flex justify-center">
            <div className="bg-primary/10 p-5 rounded-full shadow-inner">
              <Heart className="h-10 w-10 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground brand-font-cn tracking-widest">生命档案管理</h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              为每一个毛孩子建立专属的愈见档案。守护契约一经达成，即是终身的温柔相待。
            </p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 rounded-full px-8 py-6 text-lg healing-shadow-hover mt-4">
                <Plus className="w-5 h-5 mr-2" /> 建立新档案
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl rounded-[2.5rem] border-border/30">
              <DialogHeader>
                <DialogTitle className="brand-font-cn text-2xl text-primary">
                  {editingPet ? '更新生命记录' : '建立守护契约'}
                </DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-foreground/40">选择守护者 *</label>
                      <Select value={selectedOwner} onValueChange={setSelectedOwner}>
                        <SelectTrigger className="rounded-xl border-border/40 h-12">
                          <SelectValue placeholder="谁是它的守护者？" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          {users.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.real_name || user.username} ({user.email})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">毛孩子姓名 *</FormLabel>
                        <FormControl><Input placeholder="如何称呼它？" className="rounded-xl border-border/40 h-12" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="species" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">生命物种 *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-xl border-border/40 h-12">
                              <SelectValue placeholder="选择物种" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="rounded-xl">
                            <SelectItem value="cat">猫咪 🐱</SelectItem>
                            <SelectItem value="dog">狗狗 🐶</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="breed" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">具体品种</FormLabel>
                        <FormControl><Input placeholder="如：英短、金毛" className="rounded-xl border-border/40 h-12" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="birth_date" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40">降临日期</FormLabel>
                        <FormControl><Input type="date" className="rounded-xl border-border/40 h-12" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="microchip_id" render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-foreground/40 flex items-center gap-2">
                          <Shield className="w-3.5 h-3.5" /> 身份标识 (防弃养芯片ID)
                        </FormLabel>
                        <FormControl><Input placeholder="唯一的生命标识码" className="rounded-xl border-border/40 h-12" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-border/10">
                    <Button type="button" variant="ghost" className="rounded-xl" onClick={() => setIsDialogOpen(false)}>取消</Button>
                    <Button type="submit" className="bg-primary hover:bg-primary/90 rounded-xl px-8 h-12">
                      {editingPet ? '更新档案' : '达成契约'}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Pet Profiles List */}
        {pets.length === 0 ? (
          <div className="text-center py-20 bg-card/30 rounded-[3rem] border border-dashed border-border/50">
            <Sparkles className="w-16 h-16 text-primary/20 mx-auto mb-6" />
            <h3 className="text-xl font-bold text-foreground/60 brand-font-cn">此处尚无生命足迹</h3>
            <p className="text-foreground/40 text-sm mt-2">点击上方按钮，开启第一段守护之旅吧。</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pets.map((pet) => (
              <Card key={pet.id} className="group shadow-xl border-border/30 bg-card hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] overflow-hidden flex flex-col">
                <div className="relative aspect-square overflow-hidden bg-accent/10">
                  {pet.photo_url ? (
                    <img src={pet.photo_url} alt={pet.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Leaf className="w-12 h-12 text-primary/10" />
                    </div>
                  )}
                  <div className="absolute top-6 right-6 flex gap-2">
                    <Button size="icon" variant="ghost" className="bg-white/80 backdrop-blur-md rounded-full hover:bg-white text-foreground/60 hover:text-primary transition-all shadow-sm" onClick={() => handleEdit(pet)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="bg-white/80 backdrop-blur-md rounded-full hover:bg-white text-foreground/60 hover:text-destructive transition-all shadow-sm" onClick={() => handleDelete(pet.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <CardContent className="p-8 space-y-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-foreground">{pet.name}</span>
                        <span className="text-lg">{getSpeciesIcon(pet.species)}</span>
                      </div>
                      <div className="flex items-center text-[10px] font-bold text-foreground/40 uppercase tracking-widest gap-2">
                        <UserIcon className="w-3 h-3" />
                        守护者: {pet.owner?.real_name || pet.owner?.username}
                      </div>
                    </div>
                    {pet.microchip_id && (
                      <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 rounded-full px-3">
                        已植入芯片
                      </Badge>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-accent/10 p-4 rounded-2xl space-y-1">
                      <p className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">成长时刻</p>
                      <p className="text-sm font-bold text-foreground">{calculateAge(pet.birth_date)}</p>
                    </div>
                    <div className="bg-accent/10 p-4 rounded-2xl space-y-1">
                      <p className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">生命质感</p>
                      <p className="text-sm font-bold text-foreground">{pet.breed || '未知品种'}</p>
                    </div>
                  </div>
                  
                  <div className="mt-auto pt-6 border-t border-border/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className={`w-4 h-4 ${pet.is_abandoned ? 'text-destructive' : 'text-primary opacity-30'}`} />
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${pet.is_abandoned ? 'text-destructive' : 'text-foreground/30'}`}>
                        {pet.is_abandoned ? '已被弃养' : '契约稳固'}
                      </span>
                    </div>
                    <span className="text-[10px] text-foreground/20 font-medium">建立于 {new Date(pet.created_at).toLocaleDateString()}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PetProfilePage;
