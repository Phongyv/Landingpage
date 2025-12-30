import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../Reveal';

export const ResourcesSection: React.FC = () => {
  const [showAllGallery, setShowAllGallery] = useState(false);

  const additionalImages = [
    { seed: "lotus", title: "Mùa Hoa Súng", span: "" },
    { seed: "monk", title: "Nét Đẹp Tu Hành", span: "" },
    { seed: "festival", title: "Lễ Hội Chùa Hương", span: "md:col-span-2" },
    { seed: "statue", title: "Kiến Trúc Phật Giáo", span: "" },
  ];

  return (
    <section id="resources" className="py-24 bg-white">
      <div className="container mx-auto px-6">
         <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <Reveal>
              <span className="text-emerald-600 font-bold uppercase tracking-wider text-sm mb-2 block">Tài nguyên thiên nhiên</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mb-4">Kiệt Tác Của Tạo Hóa</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-stone-500 max-w-2xl text-lg">
                Hương Sơn sở hữu hệ sinh thái đa dạng và cảnh quan kỳ vĩ, là nền tảng vững chắc cho phát triển du lịch sinh thái và nghỉ dưỡng chữa lành.
              </p>
            </Reveal>
          </div>
           <Reveal delay={0.4}>
             {!showAllGallery && (
              <button 
                onClick={() => setShowAllGallery(true)}
                className="px-6 py-3 border border-emerald-900/20 text-emerald-900 rounded-full font-semibold hover:bg-emerald-900 hover:text-white transition-all duration-300 active:scale-95 flex items-center gap-2"
              >
                Xem thư viện ảnh <ArrowRight className="w-4 h-4" />
              </button>
             )}
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Reveal>
             <div className="relative group overflow-hidden rounded-3xl h-[400px]">
               <img src="https://picsum.photos/seed/yen_stream_nature/800/600" alt="Suối Yến" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-8 flex flex-col justify-end">
                  <h3 className="text-2xl text-white font-bold font-serif mb-2">Suối Yến Vĩ</h3>
                  <p className="text-stone-300 text-sm">Dòng suối thơ mộng dài 4km, huyết mạch giao thông thủy độc đáo nhất Việt Nam.</p>
               </div>
             </div>
          </Reveal>
          <Reveal delay={0.2}>
             <div className="relative group overflow-hidden rounded-3xl h-[400px]">
               <img src="https://picsum.photos/seed/apricot_forest_nature/800/600" alt="Rừng Mơ" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-8 flex flex-col justify-end">
                  <h3 className="text-2xl text-white font-bold font-serif mb-2">Rừng Mơ Hương Tích</h3>
                  <p className="text-stone-300 text-sm">Vùng nguyên liệu mơ cổ thụ lớn nhất miền Bắc, tạo nên sản phẩm OCOP đặc trưng.</p>
               </div>
             </div>
          </Reveal>
        </div>
        
        {/* Gallery Grid for "Tai nguyen" */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {['hang_dong', 'thien_nhien', 'chim_muong', 'cay_co'].map((seed, idx) => (
             <Reveal key={idx} delay={0.3 + idx * 0.1}>
               <div className="rounded-xl overflow-hidden h-48 group">
                 <img src={`https://picsum.photos/seed/${seed}/400/300`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Resource" />
               </div>
             </Reveal>
           ))}
           {showAllGallery && additionalImages.map((item, idx) => (
            <Reveal key={`extra-${idx}`} delay={idx * 0.1}>
               <div className="rounded-xl overflow-hidden h-48 group">
                <img 
                  src={`https://picsum.photos/seed/${item.seed}/400/300`} 
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" 
                  alt={item.title} 
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};