import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Leaf, LogIn, LogOut, User, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import routes from '../../routes';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, signOut, isAdmin } = useAuth();
  const navigation = routes.filter(route => route.visible !== false);

  const handleSignOut = async () => {
    await signOut();
    toast.success('已安全退出，期待下次相遇 🌿');
    navigate('/');
  };

  const displayName = profile?.display_name || profile?.username || '守护者';
  const avatarChar = displayName.charAt(0).toUpperCase();

  return (
    <header className="bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b border-border/50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center group">
              <div className="bg-primary/20 p-2 rounded-full transition-colors group-hover:bg-primary/30">
                <Leaf className="h-6 w-6 text-primary" />
              </div>
              <div className="ml-3 flex flex-col">
                <span className="text-2xl font-bold brand-font text-primary leading-none">TailRoom</span>
                <span className="text-[10px] brand-font-cn text-primary/70 tracking-widest mt-0.5">宠物疗愈空间</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  location.pathname === item.path
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-foreground/70 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Auth area */}
            <div className="ml-2 pl-2 border-l border-border/30">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-primary/10 transition-colors group">
                      <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0">
                        {profile?.avatar_url
                          ? <img src={profile.avatar_url} alt={displayName} className="w-full h-full rounded-full object-cover" />
                          : avatarChar}
                      </div>
                      <span className="text-sm text-foreground/70 group-hover:text-primary max-w-[80px] truncate">{displayName}</span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 rounded-2xl border-border/30 shadow-xl">
                    <DropdownMenuItem asChild>
                      <Link to="/profile" className="flex items-center gap-2 cursor-pointer rounded-xl">
                        <User className="h-4 w-4 text-primary/60" />
                        个人主页
                      </Link>
                    </DropdownMenuItem>
                    {isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link to="/admin" className="flex items-center gap-2 cursor-pointer rounded-xl">
                          <ShieldCheck className="h-4 w-4 text-primary/60" />
                          管理中心
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut} className="flex items-center gap-2 cursor-pointer text-destructive focus:text-destructive rounded-xl">
                      <LogOut className="h-4 w-4" />
                      退出登录
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button asChild size="sm" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground h-8 px-4 shadow-sm">
                  <Link to="/login">
                    <LogIn className="h-3.5 w-3.5 mr-1.5" />
                    登录
                  </Link>
                </Button>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            {user && (
              <Link to="/profile" className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0">
                {avatarChar}
              </Link>
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-foreground/70 hover:text-primary hover:bg-primary/10 transition-colors duration-300"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card rounded-2xl shadow-xl mt-2 mb-4 border border-border/50">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 text-base font-medium rounded-xl transition-colors duration-300 ${
                    location.pathname === item.path
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground/70 hover:text-primary hover:bg-primary/10'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-2 border-t border-border/30">
                {user ? (
                  <>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-foreground/70 hover:text-primary hover:bg-primary/10 rounded-xl"
                      >
                        <ShieldCheck className="h-4 w-4" /> 管理中心
                      </Link>
                    )}
                    <button
                      onClick={() => { setIsMenuOpen(false); handleSignOut(); }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-xl"
                    >
                      <LogOut className="h-4 w-4" /> 退出登录
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-xl"
                  >
                    <LogIn className="h-4 w-4" /> 登录 / 注册
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
