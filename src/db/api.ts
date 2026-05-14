import { supabase } from './supabase';
import type { 
  User, 
  PetProfile, 
  PetProfileForm, 
  CommunityPost, 
  CommunityPostForm, 
  PostComment, 
  StrayCatRescue, 
  StrayCatRescueForm 
} from '@/types/types';

// 用户相关API
export const userApi = {
  // 获取所有用户
  async getUsers(): Promise<User[]> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  },

  // 根据ID获取用户
  async getUserById(id: string): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    
    if (error) throw error;
    return data;
  },

  // 创建用户
  async createUser(userData: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .insert([userData])
      .select()
      .maybeSingle();
    
    if (error) throw error;
    if (!data) throw new Error('Failed to create user');
    return data;
  }
};

// 宠物档案相关API
export const petApi = {
  // 获取所有宠物档案
  async getPetProfiles(): Promise<PetProfile[]> {
    const { data, error } = await supabase
      .from('pet_profiles')
      .select(`
        *,
        owner:users(*)
      `)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  },

  // 根据主人ID获取宠物档案
  async getPetsByOwnerId(ownerId: string): Promise<PetProfile[]> {
    const { data, error } = await supabase
      .from('pet_profiles')
      .select(`
        *,
        owner:users(*)
      `)
      .eq('owner_id', ownerId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  },

  // 根据ID获取宠物档案
  async getPetById(id: string): Promise<PetProfile | null> {
    const { data, error } = await supabase
      .from('pet_profiles')
      .select(`
        *,
        owner:users(*)
      `)
      .eq('id', id)
      .maybeSingle();
    
    if (error) throw error;
    return data;
  },

  // 创建宠物档案
  async createPet(petData: PetProfileForm & { owner_id: string }): Promise<PetProfile> {
    const { data, error } = await supabase
      .from('pet_profiles')
      .insert([{
        name: petData.name,
        species: petData.species,
        breed: petData.breed || null,
        gender: petData.gender || null,
        birth_date: petData.birth_date || null,
        weight: petData.weight || null,
        color: petData.color || null,
        photo_url: petData.photo_url || null,
        microchip_id: petData.microchip_id || null,
        owner_id: petData.owner_id,
        vaccination_records: [],
        medical_history: []
      }])
      .select(`
        *,
        owner:users(*)
      `)
      .maybeSingle();
    
    if (error) throw error;
    if (!data) throw new Error('Failed to create pet profile');
    return data;
  },

  // 更新宠物档案
  async updatePet(id: string, petData: Partial<PetProfileForm>): Promise<PetProfile> {
    const { data, error } = await supabase
      .from('pet_profiles')
      .update(petData)
      .eq('id', id)
      .select(`
        *,
        owner:users(*)
      `)
      .maybeSingle();
    
    if (error) throw error;
    if (!data) throw new Error('Failed to update pet profile');
    return data;
  },

  // 删除宠物档案
  async deletePet(id: string): Promise<void> {
    const { error } = await supabase
      .from('pet_profiles')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  // 检查芯片ID是否存在
  async checkMicrochipId(microchipId: string): Promise<boolean> {
    const { data, error } = await supabase
      .from('pet_profiles')
      .select('id')
      .eq('microchip_id', microchipId)
      .maybeSingle();
    
    if (error) throw error;
    return !!data;
  }
};

// 社区相关API
export const communityApi = {
  // 获取所有帖子
  async getPosts(category?: string): Promise<CommunityPost[]> {
    let query = supabase
      .from('community_posts')
      .select(`
        *,
        author:users(*),
        pet:pet_profiles(*)
      `)
      .order('created_at', { ascending: false });
    
    if (category) {
      query = query.eq('category', category);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  },

  // 获取精选帖子
  async getFeaturedPosts(): Promise<CommunityPost[]> {
    const { data, error } = await supabase
      .from('community_posts')
      .select(`
        *,
        author:users(*),
        pet:pet_profiles(*)
      `)
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(10);
    
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  },

  // 根据ID获取帖子
  async getPostById(id: string): Promise<CommunityPost | null> {
    const { data, error } = await supabase
      .from('community_posts')
      .select(`
        *,
        author:users(*),
        pet:pet_profiles(*)
      `)
      .eq('id', id)
      .maybeSingle();
    
    if (error) throw error;
    return data;
  },

  // 创建帖子
  async createPost(postData: CommunityPostForm & { author_id: string }): Promise<CommunityPost> {
    const { data, error } = await supabase
      .from('community_posts')
      .insert([{
        title: postData.title,
        content: postData.content,
        category: postData.category,
        pet_id: postData.pet_id || null,
        author_id: postData.author_id,
        images: postData.images || []
      }])
      .select(`
        *,
        author:users(*),
        pet:pet_profiles(*)
      `)
      .maybeSingle();
    
    if (error) throw error;
    if (!data) throw new Error('Failed to create post');
    return data;
  },

  // 更新帖子
  async updatePost(id: string, postData: Partial<CommunityPostForm>): Promise<CommunityPost> {
    const { data, error } = await supabase
      .from('community_posts')
      .update(postData)
      .eq('id', id)
      .select(`
        *,
        author:users(*),
        pet:pet_profiles(*)
      `)
      .maybeSingle();
    
    if (error) throw error;
    if (!data) throw new Error('Failed to update post');
    return data;
  },

  // 删除帖子
  async deletePost(id: string): Promise<void> {
    const { error } = await supabase
      .from('community_posts')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  // 点赞帖子
  async likePost(id: string): Promise<void> {
    const { error } = await supabase.rpc('increment_likes', { post_id: id });
    if (error) throw error;
  }
};

// 评论相关API
export const commentApi = {
  // 获取帖子评论
  async getCommentsByPostId(postId: string): Promise<PostComment[]> {
    const { data, error } = await supabase
      .from('post_comments')
      .select(`
        *,
        author:users(*)
      `)
      .eq('post_id', postId)
      .order('created_at', { ascending: true });
    
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  },

  // 创建评论
  async createComment(commentData: {
    post_id: string;
    author_id: string;
    content: string;
    parent_id?: string;
  }): Promise<PostComment> {
    const { data, error } = await supabase
      .from('post_comments')
      .insert([commentData])
      .select(`
        *,
        author:users(*)
      `)
      .maybeSingle();
    
    if (error) throw error;
    if (!data) throw new Error('Failed to create comment');

    // 更新帖子评论数
    await supabase.rpc('increment_comments', { post_id: commentData.post_id });

    return data;
  }
};

// 流浪猫救助相关API
export const rescueApi = {
  // 获取所有救助信息
  async getRescueReports(status?: string): Promise<StrayCatRescue[]> {
    let query = supabase
      .from('stray_cat_rescue')
      .select(`
        *,
        reporter:users(*)
      `)
      .order('created_at', { ascending: false });
    
    if (status) {
      query = query.eq('status', status);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  },

  // 获取紧急救助信息
  async getUrgentRescues(): Promise<StrayCatRescue[]> {
    const { data, error } = await supabase
      .from('stray_cat_rescue')
      .select(`
        *,
        reporter:users(*)
      `)
      .in('urgency_level', ['high', 'urgent'])
      .eq('status', 'pending')
      .order('urgency_level', { ascending: false })
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  },

  // 根据ID获取救助信息
  async getRescueById(id: string): Promise<StrayCatRescue | null> {
    const { data, error } = await supabase
      .from('stray_cat_rescue')
      .select(`
        *,
        reporter:users(*)
      `)
      .eq('id', id)
      .maybeSingle();
    
    if (error) throw error;
    return data;
  },

  // 创建救助报告
  async createRescueReport(rescueData: StrayCatRescueForm & { reporter_id: string }): Promise<StrayCatRescue> {
    const { data, error } = await supabase
      .from('stray_cat_rescue')
      .insert([{
        title: rescueData.title,
        description: rescueData.description,
        location: rescueData.location,
        latitude: rescueData.latitude || null,
        longitude: rescueData.longitude || null,
        cat_count: rescueData.cat_count,
        health_status: rescueData.health_status || null,
        urgency_level: rescueData.urgency_level,
        contact_phone: rescueData.contact_phone,
        reporter_id: rescueData.reporter_id,
        photos: rescueData.photos || []
      }])
      .select(`
        *,
        reporter:users(*)
      `)
      .maybeSingle();
    
    if (error) throw error;
    if (!data) throw new Error('Failed to create rescue report');
    return data;
  },

  // 更新救助状态
  async updateRescueStatus(id: string, status: string, rescueOrganization?: string): Promise<StrayCatRescue> {
    const updateData: any = { status };
    if (rescueOrganization) {
      updateData.rescue_organization = rescueOrganization;
    }

    const { data, error } = await supabase
      .from('stray_cat_rescue')
      .update(updateData)
      .eq('id', id)
      .select(`
        *,
        reporter:users(*)
      `)
      .maybeSingle();
    
    if (error) throw error;
    if (!data) throw new Error('Failed to update rescue status');
    return data;
  }
};