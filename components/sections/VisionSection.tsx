import React from 'react';
import { Play } from 'lucide-react';
import { Reveal } from '../Reveal';

interface VisionSectionProps {
  onOpenVideo: () => void;
}

export const VisionSection: React.FC<VisionSectionProps> = ({ onOpenVideo }) => {
  return (
    <section className="py-20 bg-stone-900 text-white relative overflow-hidden border-b border-stone-800">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}>
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
             <Reveal>
                <div className="w-16 h-1 bg-amber-500 mb-6"></div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 leading-tight">
                  Hơn Cả Một Thước Phim, <br/>
                  <span className="text-stone-400">Đó Là Lời Cam Kết Từ Trái Tim</span>
                </h2>
             </Reveal>
             <Reveal delay={0.2}>
                <p className="text-lg text-stone-300 mb-6 leading-relaxed">
                  Video giới thiệu không chỉ tái hiện vẻ đẹp hùng vĩ của non nước Hương Sơn mà còn gửi gắm khát vọng nâng tầm di sản. Chúng tôi không chỉ xây dựng các công trình, chúng tôi kiến tạo những trải nghiệm chạm đến cảm xúc.
                </p>
                <p className="text-stone-400 italic mb-8 border-l-4 border-emerald-700 pl-4 py-2 bg-white/5 rounded-r-lg">
                  "Đầu tư vào Hương Sơn là đầu tư vào giá trị bền vững, nơi quá khứ và tương lai giao hòa."
                </p>
             </Reveal>
             <Reveal delay={0.4}>
                <button 
                  onClick={onOpenVideo}
                  className="text-amber-400 font-bold uppercase tracking-wider text-sm hover:text-amber-300 transition-colors flex items-center gap-2 group"
                >
                  Xem lại video <Play className="w-4 h-4 group-hover:scale-110 transition-transform"/>
                </button>
             </Reveal>
          </div>
          <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
             {[
               { title: "Bảo Tồn", desc: "Giữ gìn nguyên vẹn giá trị tâm linh và cảnh quan thiên nhiên.", color: "text-green-400" },
               { title: "Phát Triển", desc: "Hạ tầng hiện đại, dịch vụ đẳng cấp 5 sao chuẩn quốc tế.", color: "text-blue-400" },
               { title: "Kết Nối", desc: "Gắn kết cộng đồng địa phương với dòng chảy kinh tế mới.", color: "text-amber-400" },
               { title: "Lan Tỏa", desc: "Đưa hình ảnh Chùa Hương vươn xa trên bản đồ du lịch thế giới.", color: "text-purple-400" }
             ].map((item, idx) => (
               <Reveal key={idx} delay={0.3 + idx * 0.1}>
                 <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors h-full">
                   <h3 className={`font-bold text-xl mb-2 ${item.color}`}>{item.title}</h3>
                   <p className="text-sm text-stone-400">{item.desc}</p>
                 </div>
               </Reveal>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};