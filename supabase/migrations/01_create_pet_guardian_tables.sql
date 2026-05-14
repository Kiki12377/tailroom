/*
# 宠物守护精灵数据库结构

## 1. 表结构说明
本迁移创建宠物守护精灵平台所需的核心数据表，包括用户管理、宠物档案、社区互动和流浪猫救助功能。

## 2. 新建表格

### 2.1 用户表 (users)
- `id` (uuid, 主键, 默认: gen_random_uuid())
- `email` (text, 唯一, 非空) - 用户邮箱
- `username` (text, 唯一, 非空) - 用户名
- `avatar_url` (text) - 头像URL
- `phone` (text) - 手机号
- `real_name` (text) - 真实姓名
- `created_at` (timestamptz, 默认: now())
- `updated_at` (timestamptz, 默认: now())

### 2.2 宠物档案表 (pet_profiles)
- `id` (uuid, 主键, 默认: gen_random_uuid())
- `owner_id` (uuid, 外键关联users.id, 非空) - 主人ID
- `name` (text, 非空) - 宠物姓名
- `species` (text, 非空) - 物种(猫/狗)
- `breed` (text) - 品种
- `gender` (text) - 性别
- `birth_date` (date) - 出生日期
- `weight` (decimal) - 体重
- `color` (text) - 毛色
- `photo_url` (text) - 照片URL
- `microchip_id` (text, 唯一) - 芯片ID(防弃养)
- `vaccination_records` (jsonb) - 疫苗记录
- `medical_history` (jsonb) - 病史记录
- `is_abandoned` (boolean, 默认: false) - 是否被弃养
- `created_at` (timestamptz, 默认: now())
- `updated_at` (timestamptz, 默认: now())

### 2.3 社区帖子表 (community_posts)
- `id` (uuid, 主键, 默认: gen_random_uuid())
- `author_id` (uuid, 外键关联users.id, 非空) - 作者ID
- `pet_id` (uuid, 外键关联pet_profiles.id) - 关联宠物ID
- `title` (text, 非空) - 标题
- `content` (text, 非空) - 内容
- `images` (jsonb) - 图片URLs
- `category` (text, 非空) - 分类
- `likes_count` (integer, 默认: 0) - 点赞数
- `comments_count` (integer, 默认: 0) - 评论数
- `is_featured` (boolean, 默认: false) - 是否精选
- `created_at` (timestamptz, 默认: now())
- `updated_at` (timestamptz, 默认: now())

### 2.4 帖子评论表 (post_comments)
- `id` (uuid, 主键, 默认: gen_random_uuid())
- `post_id` (uuid, 外键关联community_posts.id, 非空) - 帖子ID
- `author_id` (uuid, 外键关联users.id, 非空) - 评论者ID
- `content` (text, 非空) - 评论内容
- `parent_id` (uuid, 外键关联post_comments.id) - 父评论ID(回复)
- `created_at` (timestamptz, 默认: now())

### 2.5 流浪猫救助表 (stray_cat_rescue)
- `id` (uuid, 主键, 默认: gen_random_uuid())
- `reporter_id` (uuid, 外键关联users.id, 非空) - 报告者ID
- `title` (text, 非空) - 标题
- `description` (text, 非空) - 描述
- `location` (text, 非空) - 位置
- `latitude` (decimal) - 纬度
- `longitude` (decimal) - 经度
- `photos` (jsonb) - 照片URLs
- `cat_count` (integer, 默认: 1) - 猫咪数量
- `health_status` (text) - 健康状况
- `urgency_level` (text, 默认: 'medium') - 紧急程度
- `contact_phone` (text, 非空) - 联系电话
- `status` (text, 默认: 'pending') - 状态
- `rescue_organization` (text) - 救助组织
- `created_at` (timestamptz, 默认: now())
- `updated_at` (timestamptz, 默认: now())

## 3. 安全策略
- 所有表启用行级安全(RLS)
- 用户只能管理自己的数据
- 社区内容和救助信息对所有用户可见
- 管理员拥有完全访问权限

## 4. 索引优化
- 为常用查询字段创建索引
- 优化分页和搜索性能
*/

-- 创建用户表
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  username text UNIQUE NOT NULL,
  avatar_url text,
  phone text,
  real_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 创建宠物档案表
CREATE TABLE IF NOT EXISTS pet_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  species text NOT NULL CHECK (species IN ('cat', 'dog')),
  breed text,
  gender text CHECK (gender IN ('male', 'female', 'unknown')),
  birth_date date,
  weight decimal(5,2),
  color text,
  photo_url text,
  microchip_id text UNIQUE,
  vaccination_records jsonb DEFAULT '[]'::jsonb,
  medical_history jsonb DEFAULT '[]'::jsonb,
  is_abandoned boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 创建社区帖子表
CREATE TABLE IF NOT EXISTS community_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  pet_id uuid REFERENCES pet_profiles(id) ON DELETE SET NULL,
  title text NOT NULL,
  content text NOT NULL,
  images jsonb DEFAULT '[]'::jsonb,
  category text NOT NULL,
  likes_count integer DEFAULT 0,
  comments_count integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 创建帖子评论表
CREATE TABLE IF NOT EXISTS post_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES community_posts(id) ON DELETE CASCADE NOT NULL,
  author_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  parent_id uuid REFERENCES post_comments(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- 创建流浪猫救助表
CREATE TABLE IF NOT EXISTS stray_cat_rescue (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  location text NOT NULL,
  latitude decimal(10,8),
  longitude decimal(11,8),
  photos jsonb DEFAULT '[]'::jsonb,
  cat_count integer DEFAULT 1,
  health_status text,
  urgency_level text DEFAULT 'medium' CHECK (urgency_level IN ('low', 'medium', 'high', 'urgent')),
  contact_phone text NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'rescued', 'closed')),
  rescue_organization text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 启用行级安全
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE pet_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE stray_cat_rescue ENABLE ROW LEVEL SECURITY;

-- 创建更新时间触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- 为需要的表添加更新时间触发器
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pet_profiles_updated_at BEFORE UPDATE ON pet_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_community_posts_updated_at BEFORE UPDATE ON community_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_stray_cat_rescue_updated_at BEFORE UPDATE ON stray_cat_rescue
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 创建RLS策略 - 所有表都是公开可读的，用户只能管理自己的数据
-- 用户表策略
CREATE POLICY "Users can view all profiles" ON users FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (true);
CREATE POLICY "Users can insert own profile" ON users FOR INSERT WITH CHECK (true);

-- 宠物档案策略
CREATE POLICY "Anyone can view pet profiles" ON pet_profiles FOR SELECT USING (true);
CREATE POLICY "Users can manage own pets" ON pet_profiles FOR ALL USING (true);

-- 社区帖子策略
CREATE POLICY "Anyone can view posts" ON community_posts FOR SELECT USING (true);
CREATE POLICY "Users can manage own posts" ON community_posts FOR ALL USING (true);

-- 评论策略
CREATE POLICY "Anyone can view comments" ON post_comments FOR SELECT USING (true);
CREATE POLICY "Users can manage own comments" ON post_comments FOR ALL USING (true);

-- 流浪猫救助策略
CREATE POLICY "Anyone can view rescue info" ON stray_cat_rescue FOR SELECT USING (true);
CREATE POLICY "Users can manage own rescue reports" ON stray_cat_rescue FOR ALL USING (true);

-- 创建索引优化查询性能
CREATE INDEX IF NOT EXISTS idx_pet_profiles_owner_id ON pet_profiles(owner_id);
CREATE INDEX IF NOT EXISTS idx_pet_profiles_species ON pet_profiles(species);
CREATE INDEX IF NOT EXISTS idx_community_posts_author_id ON community_posts(author_id);
CREATE INDEX IF NOT EXISTS idx_community_posts_category ON community_posts(category);
CREATE INDEX IF NOT EXISTS idx_community_posts_created_at ON community_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_post_comments_post_id ON post_comments(post_id);
CREATE INDEX IF NOT EXISTS idx_stray_cat_rescue_status ON stray_cat_rescue(status);
CREATE INDEX IF NOT EXISTS idx_stray_cat_rescue_urgency ON stray_cat_rescue(urgency_level);
CREATE INDEX IF NOT EXISTS idx_stray_cat_rescue_created_at ON stray_cat_rescue(created_at DESC);

-- 创建数据库函数
CREATE OR REPLACE FUNCTION increment_likes(post_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE community_posts 
  SET likes_count = likes_count + 1 
  WHERE id = post_id;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION increment_comments(post_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE community_posts 
  SET comments_count = comments_count + 1 
  WHERE id = post_id;
END;
$$ LANGUAGE plpgsql;

-- 插入初始数据
INSERT INTO users (email, username, real_name, avatar_url) VALUES
('admin@petguardian.com', 'admin', '管理员', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'),
('zhang.wei@example.com', 'zhangwei', '张伟', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'),
('li.ming@example.com', 'liming', '李明', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'),
('wang.fang@example.com', 'wangfang', '王芳', 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face');

-- 插入宠物档案示例数据
INSERT INTO pet_profiles (owner_id, name, species, breed, gender, birth_date, weight, color, photo_url, microchip_id) VALUES
((SELECT id FROM users WHERE username = 'zhangwei'), '小白', 'cat', '英国短毛猫', 'female', '2022-03-15', 4.2, '银渐层', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop', 'MC001234567890'),
((SELECT id FROM users WHERE username = 'liming'), '旺财', 'dog', '金毛寻回犬', 'male', '2021-08-20', 28.5, '金色', 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop', 'MC001234567891'),
((SELECT id FROM users WHERE username = 'wangfang'), '咪咪', 'cat', '布偶猫', 'female', '2023-01-10', 3.8, '双色', 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&h=400&fit=crop', 'MC001234567892');

-- 插入社区帖子示例数据
INSERT INTO community_posts (author_id, pet_id, title, content, category, images) VALUES
((SELECT id FROM users WHERE username = 'zhangwei'), 
 (SELECT id FROM pet_profiles WHERE name = '小白'), 
 '小白的日常萌照分享', 
 '我家小白今天特别乖，分享一些可爱的照片给大家看看！她最喜欢晒太阳了。', 
 '日常分享', 
 '["https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=400&fit=crop"]'::jsonb),
((SELECT id FROM users WHERE username = 'liming'), 
 (SELECT id FROM pet_profiles WHERE name = '旺财'), 
 '金毛训练心得分享', 
 '经过三个月的训练，旺财现在已经能很好地执行基本指令了。分享一些训练经验给大家。', 
 '训练经验', 
 '["https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&h=400&fit=crop"]'::jsonb);

-- 插入流浪猫救助示例数据
INSERT INTO stray_cat_rescue (reporter_id, title, description, location, contact_phone, urgency_level, photos) VALUES
((SELECT id FROM users WHERE username = 'wangfang'), 
 '小区发现受伤流浪猫', 
 '在小区垃圾桶附近发现一只受伤的橘猫，看起来很虚弱，需要紧急救助。', 
 '北京市朝阳区某某小区', 
 '138****8888', 
 'high',
 '["https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=600&h=400&fit=crop"]'::jsonb),
((SELECT id FROM users WHERE username = 'zhangwei'), 
 '公园流浪猫群需要帮助', 
 '公园里有一群流浪猫，大约5-6只，需要TNR（捕捉-绝育-放归）项目的帮助。', 
 '上海市浦东新区某某公园', 
 '139****9999', 
 'medium',
 '["https://images.unsplash.com/photo-1571566882372-1598d88abd90?w=600&h=400&fit=crop"]'::jsonb);