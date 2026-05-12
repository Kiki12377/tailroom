import React from "react";
import { Leaf, Phone, Mail, Clock, ShieldCheck } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border/30">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand & About */}
          <div className="md:col-span-1 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="bg-primary/20 p-2 rounded-full">
                <Leaf className="h-5 w-5 text-primary" />
              </div>
              <span className="text-2xl font-bold brand-font text-primary">TailRoom</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed">
              TailRoom 是一个专注于宠物疗愈与科学养育的服务平台。我们相信每一个生命都值得被温柔以待，用专业与爱心守护每一个毛孩子的幸福生活。
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold tracking-widest text-primary uppercase">服务支持</h3>
            <ul className="space-y-4 text-sm text-foreground/60">
              <li><a href="/health-consultation" className="hover:text-primary transition-colors">愈见咨询</a></li>
              <li><a href="/feeding-guide" className="hover:text-primary transition-colors">科学养育</a></li>
              <li><a href="/spirit" className="hover:text-primary transition-colors">TailRoom Spirit</a></li>
              <li><a href="/knowledge-base" className="hover:text-primary transition-colors">愈见知识库</a></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold tracking-widest text-primary uppercase">联系我们</h3>
            <div className="text-foreground/60 space-y-4 text-sm">
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-primary/70 mr-3" />
                <span>400-888-0000</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-primary/70 mr-3" />
                <span>hello@tailroom.com</span>
              </div>
              <div className="flex items-start">
                <span className="text-primary/70 mr-3 text-lg leading-none">📍</span>
                <span>北京市朝阳区宠物疗愈中心</span>
              </div>
            </div>
          </div>

          {/* Service Hours */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold tracking-widest text-primary uppercase">服务时间</h3>
            <div className="text-foreground/60 space-y-4 text-sm">
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-primary/70 mr-3" />
                <span>周一至周五：9:00 - 21:00</span>
              </div>
              <div className="flex items-center">
                <ShieldCheck className="h-4 w-4 text-primary/70 mr-3" />
                <span>Spirit 伙伴：24小时在线</span>
              </div>
              <div className="bg-accent/30 p-4 rounded-2xl border border-primary/10">
                <p className="text-xs text-primary font-medium leading-relaxed">
                  TailRoom Spirit 随时准备好为您和您的宠物提供灵感与支持。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-16 pt-8 border-t border-border/30">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center text-foreground/40 text-xs">
              <span>© {currentYear} TailRoom 宠物疗愈空间. All rights reserved.</span>
            </div>
            <div className="flex space-x-8 text-xs text-foreground/40">
              <span className="hover:text-primary transition-colors cursor-pointer">隐私政策</span>
              <span className="hover:text-primary transition-colors cursor-pointer">服务条款</span>
              <span className="hover:text-primary transition-colors cursor-pointer">用户协议</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
