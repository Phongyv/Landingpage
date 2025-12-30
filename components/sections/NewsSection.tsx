import React, { useState } from 'react';
import { Calendar, ArrowRight, ChevronDown } from 'lucide-react';
import { Reveal } from '../Reveal';

export const NewsSection: React.FC = () => {
  const [visibleNewsCount, setVisibleNewsCount] = useState(3);

  const newsItems = [
    {
      id: 1,
      title: "Lễ Hội Chùa Hương 2024: Đón Nhận Bằng Di Sản Văn Hóa",
      date: "15 Tháng 02, 2024",
      image: "https://picsum.photos/seed/news_festival/600/400",
      excerpt: "Khai mạc lễ hội Chùa Hương năm nay với nhiều điểm mới trong công tác tổ chức và bảo tồn, thu hút hàng vạn du khách thập phương.",
      category: "Sự kiện"
    },
    {
      id: 2,
      title: "Khởi Công Tuyến Cáp Treo Mới: Rút Ngắn Thời Gian Di Chuyển",
      date: "10 Tháng 03, 2024",
      image: "https://picsum.photos/seed/news_cablecar/600/400",
      excerpt: "Hệ thống cáp treo hiện đại tiêu chuẩn Châu Âu sẽ chính thức đi vào hoạt động, nâng công suất vận chuyển lên 5000 khách/giờ.",
      category: "Hạ tầng"
    },
    {
      id: 3,
      title: "Hương Sơn Invest Ký Kết Hợp Tác Với InterContinental",
      date: "05 Tháng 04, 2024",
      image: "https://picsum.photos/seed/news_signing/600/400",
      excerpt: "Cú bắt tay lịch sử đánh dấu bước ngoặt đưa du lịch nghỉ dưỡng tại Hương Sơn vươn tầm quốc tế với tiêu chuẩn 5 sao.",
      category: "Kinh doanh"
    },
  ];

  const handleLoadMoreNews = () => {
    setVisibleNewsCount(prev => prev + 3);
  };

  return (
    <section id="news" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <Reveal>
            <span className="text-emerald-600 font-bold uppercase tracking-wider text-sm mb-2 block">Cập nhật 24/7</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mb-6">Tin Tức & Sự Kiện</h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsItems.slice(0, visibleNewsCount).map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.1}>
              <div className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-stone-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute top-4 left-4 bg-emerald-900/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    {item.category}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-stone-400 text-xs mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-emerald-950 mb-3 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-stone-600 text-sm mb-6 line-clamp-3 flex-1">
                    {item.excerpt}
                  </p>
                  <a href="#" className="inline-flex items-center gap-2 text-emerald-700 font-bold text-sm hover:gap-3 transition-all">
                    Xem chi tiết <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {visibleNewsCount < newsItems.length && (
          <Reveal delay={0.2}>
            <div className="mt-12 text-center">
              <button 
                onClick={handleLoadMoreNews}
                className="px-8 py-3 bg-white border border-emerald-900/20 text-emerald-900 font-bold rounded-full hover:bg-emerald-900 hover:text-white transition-all shadow-sm hover:shadow-lg flex items-center gap-2 mx-auto"
              >
                Xem thêm tin tức <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};