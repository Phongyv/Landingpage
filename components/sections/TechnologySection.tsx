import React from 'react';
import { Wifi, QrCode, Cpu, Smartphone } from 'lucide-react';
import { Reveal } from '../Reveal';

export const TechnologySection: React.FC = () => {
  return (
    <section id="technology" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
             <Reveal>
               <span className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-2 block">Công nghệ 4.0</span>
               <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mb-6">Chuyển Đổi Số Toàn Diện</h2>
               <p className="text-stone-600 text-lg mb-8">
                 Hương Sơn Invest tiên phong ứng dụng công nghệ cao vào quản lý và vận hành, mang lại trải nghiệm du lịch thông minh, không điểm chạm.
               </p>
             </Reveal>
             
             <div className="space-y-6">
               <Reveal delay={0.1}>
                 <div className="flex gap-4">
                   <div className="p-3 bg-blue-100 text-blue-600 rounded-xl h-fit"><Wifi className="w-6 h-6"/></div>
                   <div>
                     <h4 className="font-bold text-emerald-900 text-lg">Hạ tầng Smart City</h4>
                     <p className="text-stone-500">Phủ sóng Wifi 6 toàn khu vực, hệ thống camera AI giám sát an ninh 24/7.</p>
                   </div>
                 </div>
               </Reveal>
               <Reveal delay={0.2}>
                 <div className="flex gap-4">
                   <div className="p-3 bg-blue-100 text-blue-600 rounded-xl h-fit"><QrCode className="w-6 h-6"/></div>
                   <div>
                     <h4 className="font-bold text-emerald-900 text-lg">Vé điện tử & Super App</h4>
                     <p className="text-stone-500">Đặt vé, thanh toán, tìm kiếm dịch vụ tất cả trong một ứng dụng duy nhất.</p>
                   </div>
                 </div>
               </Reveal>
               <Reveal delay={0.3}>
                 <div className="flex gap-4">
                   <div className="p-3 bg-blue-100 text-blue-600 rounded-xl h-fit"><Cpu className="w-6 h-6"/></div>
                   <div>
                     <h4 className="font-bold text-emerald-900 text-lg">Phân tích dữ liệu lớn</h4>
                     <p className="text-stone-500">Sử dụng Big Data để phân tích hành vi du khách, tối ưu hóa hoạt động kinh doanh.</p>
                   </div>
                 </div>
               </Reveal>
             </div>
          </div>
          
          <div className="lg:w-1/2 relative">
             <Reveal delay={0.4}>
               <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                 <img src="https://picsum.photos/seed/tech_app/600/800" alt="App giao diện" className="w-full h-auto" />
               </div>
               {/* Decor */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
               <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce">
                  <div className="bg-green-100 p-3 rounded-full"><Smartphone className="w-6 h-6 text-green-600"/></div>
                  <div>
                    <p className="text-xs text-stone-500">Tải xuống ứng dụng</p>
                    <p className="font-bold text-emerald-900">Huong Son Smart</p>
                  </div>
               </div>
             </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};