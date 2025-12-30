import React from 'react';
import { ScrollText, ShieldCheck, HeartHandshake } from 'lucide-react';
import { Reveal } from '../Reveal';

export const EnvironmentSection: React.FC = () => {
  return (
    <section id="environment" className="py-24 bg-stone-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <Reveal>
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl group">
                <img src="https://picsum.photos/seed/invest_meeting/800/1000" alt="Hội nghị xúc tiến đầu tư" className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </Reveal>
            <div className="absolute -bottom-10 -right-10 z-0 w-72 h-72 bg-emerald-200 rounded-full blur-3xl opacity-40 mix-blend-multiply"></div>
            <div className="absolute -top-10 -left-10 z-0 w-72 h-72 bg-amber-200 rounded-full blur-3xl opacity-40 mix-blend-multiply"></div>
          </div>

          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="text-amber-600 font-bold uppercase tracking-wider text-sm mb-2 block">Môi trường đầu tư</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mb-6 leading-tight">
                Chính Sách Cởi Mở <br/>
                <span className="text-emerald-700">Đồng Hành Cùng Nhà Đầu Tư</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="space-y-6 text-stone-600 leading-relaxed text-lg text-justify">
                <p>
                  Hương Sơn Invest tự hào mang đến một môi trường đầu tư minh bạch, an toàn và hiệu quả. Chúng tôi nhận được sự hậu thuẫn mạnh mẽ từ UBND TP. Hà Nội và huyện Mỹ Đức với các cơ chế đặc thù cho du lịch di sản.
                </p>
                <ul className="space-y-4 mt-6">
                  {[
                    { icon: ScrollText, title: "Cơ chế 'Một cửa'", desc: "Quy trình thủ tục hành chính được tinh gọn, hỗ trợ pháp lý trọn gói từ A-Z." },
                    { icon: ShieldCheck, title: "An toàn pháp lý", desc: "100% dự án đã được phê duyệt quy hoạch 1/500 và có sổ đỏ sở hữu lâu dài." },
                    { icon: HeartHandshake, title: "Ưu đãi đặc biệt", desc: "Miễn thuế đất 5 năm đầu và giảm 50% thuế thu nhập doanh nghiệp trong 2 năm tiếp theo." }
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-4">
                      <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg h-fit">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-emerald-900">{item.title}</h4>
                        <p className="text-sm text-stone-500">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};