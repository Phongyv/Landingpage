import React from 'react';
import { TrendingUp, Building, Users } from 'lucide-react';
import { Reveal } from '../Reveal';

export const EconomySection: React.FC = () => {
  return (
    <section id="economy" className="py-24 bg-emerald-900 text-white relative overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute top-0 right-0 p-20 opacity-10 transform rotate-45">
        <div className="w-64 h-64 border-4 border-white rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <Reveal>
             <span className="text-amber-400 font-bold uppercase tracking-wider text-sm mb-2 block">Động lực tăng trưởng</span>
             <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Tiềm Năng Kinh Tế Vượt Trội</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-emerald-100 text-lg">
              Hương Sơn là "mỏ vàng" của du lịch miền Bắc với dòng tiền ổn định từ lễ hội dài nhất Việt Nam (3 tháng) và xu hướng du lịch tâm linh quanh năm.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: TrendingUp, label: "Tăng trưởng GRDP", value: "12%", desc: "Mức tăng trưởng kinh tế du lịch hàng năm của vùng." },
            { icon: Building, label: "Doanh thu du lịch", value: "3K Tỷ", desc: "Doanh thu ước tính từ dịch vụ du lịch năm 2025." },
            { icon: Users, label: "Lượng khách", value: "2.5M", desc: "Khách tham quan và lưu trú mỗi năm." }
          ].map((stat, idx) => (
            <Reveal key={idx} delay={idx * 0.2}>
              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/20 transition-all text-center">
                <stat.icon className="w-10 h-10 text-amber-400 mx-auto mb-4" />
                <h3 className="text-5xl font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-emerald-200 font-medium mb-2">{stat.label}</p>
                <p className="text-sm text-emerald-100/70">{stat.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-10 md:p-16 text-stone-800">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif font-bold text-emerald-950 mb-4">Mô Hình Kinh Tế & Sản Phẩm</h3>
            <p className="text-stone-500">Các kênh đầu tư sinh lời bền vững tại Hương Sơn Invest</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="group border border-stone-100 rounded-2xl p-6 hover:shadow-xl transition-all hover:-translate-y-2">
               <div className="h-48 rounded-xl overflow-hidden mb-6">
                 <img src="https://picsum.photos/seed/shophouse_eco/600/400" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Shophouse" />
               </div>
               <h4 className="text-xl font-bold text-emerald-900 mb-2">Shophouse Lễ Hội</h4>
               <p className="text-sm text-stone-500 mb-4">Kinh doanh dịch vụ ẩm thực, lưu niệm phục vụ triệu lượt khách.</p>
               <span className="text-amber-600 font-bold text-sm">Lợi nhuận: 15-20%/năm</span>
             </div>
             <div className="group border border-stone-100 rounded-2xl p-6 hover:shadow-xl transition-all hover:-translate-y-2">
               <div className="h-48 rounded-xl overflow-hidden mb-6">
                 <img src="https://picsum.photos/seed/villa_eco/600/400" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Resort" />
               </div>
               <h4 className="text-xl font-bold text-emerald-900 mb-2">Zen Villas</h4>
               <p className="text-sm text-stone-500 mb-4">Biệt thự nghỉ dưỡng chữa lành, vận hành bởi InterContinental.</p>
               <span className="text-amber-600 font-bold text-sm">Chia sẻ doanh thu 85/15</span>
             </div>
             <div className="group border border-stone-100 rounded-2xl p-6 hover:shadow-xl transition-all hover:-translate-y-2">
               <div className="h-48 rounded-xl overflow-hidden mb-6">
                 <img src="https://picsum.photos/seed/land_eco/600/400" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Infrastructure Shares" />
               </div>
               <h4 className="text-xl font-bold text-emerald-900 mb-2">Cổ Phần Hạ Tầng</h4>
               <p className="text-sm text-stone-500 mb-4">Đầu tư vào hệ thống cáp treo và bến thuyền thông minh.</p>
               <span className="text-amber-600 font-bold text-sm">Cổ tức ổn định</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};