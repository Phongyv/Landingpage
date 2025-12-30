import React from 'react';
import { Route, Building2, Truck, LandPlot } from 'lucide-react';
import { Reveal } from '../Reveal';

export const InfrastructureSection: React.FC = () => {
  return (
    <section id="infrastructure" className="py-24 bg-stone-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
           <div className="max-w-2xl">
             <Reveal>
               <span className="text-amber-600 font-bold uppercase tracking-wider text-sm mb-2 block">Kết nối & Phát triển</span>
               <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mb-4">Hạ Tầng Đồng Bộ</h2>
               <p className="text-stone-600 text-lg">Mạng lưới giao thông và cơ sở vật chất kỹ thuật được đầu tư bài bản, sẵn sàng đón đầu làn sóng tăng trưởng.</p>
             </Reveal>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           <Reveal delay={0.1}>
              <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group">
                 <Route className="w-10 h-10 text-emerald-600 mb-4 group-hover:scale-110 transition-transform" />
                 <h4 className="font-bold text-lg text-emerald-900 mb-2">Đường Vành Đai 4</h4>
                 <p className="text-sm text-stone-500">Kết nối trực tiếp, rút ngắn thời gian di chuyển từ trung tâm Hà Nội chỉ còn 45 phút.</p>
              </div>
           </Reveal>
           <Reveal delay={0.2}>
              <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group">
                 <Building2 className="w-10 h-10 text-emerald-600 mb-4 group-hover:scale-110 transition-transform" />
                 <h4 className="font-bold text-lg text-emerald-900 mb-2">Bến Xe Trung Tâm</h4>
                 <p className="text-sm text-stone-500">Quy mô 20ha, tích hợp trạm sạc điện và khu vực dịch vụ, công suất 5000 xe/ngày.</p>
              </div>
           </Reveal>
           <Reveal delay={0.3}>
              <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group">
                 <Truck className="w-10 h-10 text-emerald-600 mb-4 group-hover:scale-110 transition-transform" />
                 <h4 className="font-bold text-lg text-emerald-900 mb-2">Hậu Cần Logistic</h4>
                 <p className="text-sm text-stone-500">Kho bãi và chuỗi cung ứng thực phẩm sạch phục vụ toàn bộ khu du lịch.</p>
              </div>
           </Reveal>
           <Reveal delay={0.4}>
              <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group">
                 <LandPlot className="w-10 h-10 text-emerald-600 mb-4 group-hover:scale-110 transition-transform" />
                 <h4 className="font-bold text-lg text-emerald-900 mb-2">Quy Hoạch 1/500</h4>
                 <p className="text-sm text-stone-500">Hạ tầng điện, nước, xử lý thải được quy hoạch ngầm hóa, bảo vệ cảnh quan.</p>
              </div>
           </Reveal>
        </div>

        {/* Roadmap visual embedded within infrastructure */}
        <div className="mt-16 bg-white rounded-3xl p-8 border border-stone-200">
           <h3 className="text-xl font-bold text-emerald-950 mb-8 text-center">Tiến Độ Hạ Tầng Trọng Điểm</h3>
           <div className="relative">
              <div className="absolute left-0 top-1/2 w-full h-1 bg-emerald-100 -translate-y-1/2 hidden md:block"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                 {[
                   { time: "Q4/2024", title: "Giải phóng mặt bằng", status: "Hoàn thành 90%" },
                   { time: "Q2/2025", title: "Khởi công Bến xe", status: "Đang chuẩn bị" },
                   { time: "Q1/2026", title: "Thông xe tuyến nối", status: "Dự kiến" },
                   { time: "2027", title: "Vận hành toàn bộ", status: "Tầm nhìn" }
                 ].map((item, idx) => (
                   <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                      <div className="w-4 h-4 rounded-full bg-emerald-600 border-4 border-white shadow-md mb-4"></div>
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full mb-2">{item.time}</span>
                      <h4 className="font-bold text-emerald-900">{item.title}</h4>
                      <p className="text-xs text-stone-500">{item.status}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};