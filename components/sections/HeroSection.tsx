import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Reveal } from '../Reveal';

interface HeroSectionProps {
  onOpenVideo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenVideo }) => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/pagoda_mountain/1920/1080" 
          alt="Chùa Hương Landscape" 
          className="w-full h-full object-cover scale-105 animate-[kenburns_20s_infinite_alternate]"
          style={{ animation: 'kenburns 30s ease-in-out infinite alternate' }}
        />
        <style>{`
          @keyframes kenburns {
            0% { transform: scale(1); }
            100% { transform: scale(1.1); }
          }
        `}</style>
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/40 via-emerald-900/20 to-emerald-950/90"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <Reveal>
          <div className="inline-block border border-amber-300/30 bg-amber-900/20 backdrop-blur-md px-6 py-2 rounded-full mb-8 hover:bg-amber-900/30 transition-colors cursor-default">
            <span className="text-amber-300 text-xs md:text-sm font-bold tracking-[0.2em] uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              Di sản Quốc gia Đặc biệt
            </span>
          </div>
        </Reveal>
        
        <Reveal delay={0.2}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight drop-shadow-lg">
            Đánh Thức <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-[length:200%_auto] animate-[shine_3s_linear_infinite]">
              Huyền Thoại Hương Sơn
            </span>
          </h1>
          <style>{`
            @keyframes shine {
              to { background-position: 200% center; }
            }
          `}</style>
        </Reveal>

        <Reveal delay={0.4}>
          <p className="text-lg md:text-xl text-stone-100 max-w-3xl mx-auto mb-12 font-light leading-relaxed drop-shadow-md">
            Cơ hội đầu tư độc bản vào quần thể du lịch tâm linh & nghỉ dưỡng 5 sao lớn nhất miền Bắc. Nơi dòng tiền thịnh vượng hòa cùng mạch nguồn di sản.
          </p>
        </Reveal>

        <Reveal delay={0.6}>
          <div className="flex flex-col items-center gap-8">
            <div className="flex flex-col md:flex-row gap-5 justify-center items-center">
              <a 
                href="#contact" 
                className="w-full md:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-full transition-all flex items-center justify-center gap-2 group shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 hover:-translate-y-1"
              >
                Nhận Bảng Giá Đợt 1
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#economy" 
                className="w-full md:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold rounded-full transition-all hover:-translate-y-1"
              >
                Tiềm Năng Kinh Tế
              </a>
            </div>

            <button 
              onClick={onOpenVideo}
              className="flex items-center gap-3 text-white/90 hover:text-amber-400 transition-colors group cursor-pointer animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700 fill-mode-forwards opacity-0"
              style={{ animationFillMode: 'forwards', animationDelay: '0.8s' }}
            >
              <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all backdrop-blur-sm shadow-lg shadow-white/5">
                <Play className="w-5 h-5 fill-current ml-1" />
              </div>
              <span className="font-semibold tracking-wide border-b border-transparent group-hover:border-amber-400 transition-colors pb-0.5">
                Xem Video Giới Thiệu
              </span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};