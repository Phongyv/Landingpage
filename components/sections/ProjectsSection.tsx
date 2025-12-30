import React from 'react';
import { ArrowRight, Hotel, CableCar, Landmark, Wallet, MapPin } from 'lucide-react';
import { Reveal } from '../Reveal';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
           <Reveal>
             <span className="text-amber-600 font-bold uppercase tracking-wider text-sm mb-2 block">Danh mục đầu tư</span>
             <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mb-4">Các Dự Án Trọng Điểm</h2>
             <p className="text-stone-600 text-lg max-w-2xl">
               Khám phá các dự án quy mô lớn đang kêu gọi đầu tư với pháp lý hoàn chỉnh và tiềm năng sinh lời vượt trội.
             </p>
           </Reveal>
           <Reveal delay={0.2}>
             <a href="#contact" className="hidden md:flex items-center gap-2 text-emerald-700 font-bold hover:text-amber-600 transition-colors">
               Tải Brochure dự án <ArrowRight className="w-5 h-5"/>
             </a>
           </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Khu Nghỉ Dưỡng Suối Yến",
              desc: "Resort 5 sao biệt lập, kiến trúc thiền đương đại view trọn dòng Suối Yến.",
              icon: Hotel,
              capital: "5.000 Tỷ",
              scale: "50 Ha",
              image: "https://picsum.photos/seed/resort_project/600/400"
            },
            {
              title: "Cáp Treo Hương Tích 2",
              desc: "Hệ thống cáp treo 3 dây công suất lớn giảm tải cho tuyến cũ.",
              icon: CableCar,
              capital: "2.500 Tỷ",
              scale: "3.5 Km",
              image: "https://picsum.photos/seed/cable_project/600/400"
            },
            {
              title: "Trung Tâm Văn Hóa Phật Giáo",
              desc: "Bảo tàng số, trung tâm hội nghị quốc tế và không gian thiền định.",
              icon: Landmark,
              capital: "1.200 Tỷ",
              scale: "15 Ha",
              image: "https://picsum.photos/seed/culture_project/600/400"
            }
          ].map((proj, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-stone-100 group hover:shadow-2xl transition-all duration-300">
                <div className="relative h-60 overflow-hidden">
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-sm">
                    <proj.icon className="w-6 h-6 text-emerald-700" />
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-emerald-950 mb-3 group-hover:text-amber-600 transition-colors">{proj.title}</h3>
                  <p className="text-stone-600 mb-6 min-h-[3rem]">{proj.desc}</p>
                  <div className="grid grid-cols-2 gap-4 border-t border-stone-100 pt-6">
                    <div>
                      <p className="text-xs text-stone-400 uppercase font-bold mb-1">Vốn đầu tư</p>
                      <div className="flex items-center gap-2 text-emerald-800 font-bold">
                        <Wallet className="w-4 h-4" /> {proj.capital}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-stone-400 uppercase font-bold mb-1">Quy mô</p>
                      <div className="flex items-center gap-2 text-emerald-800 font-bold">
                        <MapPin className="w-4 h-4" /> {proj.scale}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};