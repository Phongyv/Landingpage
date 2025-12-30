import React, { useState } from 'react';
import { Phone, Mail, CheckCircle2, Loader2, ArrowRight, Facebook, Instagram, Youtube } from 'lucide-react';
import { Reveal } from '../Reveal';

export const ContactSection: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-emerald-950 text-white relative">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-600 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-amber-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/2 sticky top-24">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-emerald-700 rounded-full text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Đang mở đăng ký đợt 1
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
                Đồng Hành Cùng <br />
                <span className="text-amber-400">Kiến Tạo Tương Lai</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-emerald-200 text-lg mb-10 max-w-md leading-relaxed">
                Trở thành đối tác chiến lược để cùng chúng tôi đánh thức vẻ đẹp tiềm ẩn của Hương Sơn. Để lại thông tin, bộ phận CSKH VIP sẽ liên hệ tư vấn trong vòng 24h.
              </p>
            </Reveal>
            
            <div className="space-y-6">
              <a href="tel:+84912345678" className="flex items-center gap-4 group p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                <div className="bg-emerald-800 p-4 rounded-full group-hover:bg-amber-500 transition-colors shadow-lg">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-emerald-300 text-sm font-medium">Hotline Đầu tư 24/7</p>
                  <p className="text-2xl font-bold font-serif group-hover:text-amber-400 transition-colors">+84 912 345 678</p>
                </div>
              </a>
              <a href="mailto:invest@huongson.vn" className="flex items-center gap-4 group p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                <div className="bg-emerald-800 p-4 rounded-full group-hover:bg-amber-500 transition-colors shadow-lg">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-emerald-300 text-sm font-medium">Email Liên hệ</p>
                  <p className="text-2xl font-bold font-serif group-hover:text-amber-400 transition-colors">invest@huongson.vn</p>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <Reveal delay={0.3} width="100%">
              {formStatus === 'success' ? (
                <div className="bg-white text-stone-800 p-8 md:p-12 rounded-3xl shadow-2xl text-center min-h-[500px] flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-emerald-950 mb-4">Gửi thông tin thành công!</h3>
                  <p className="text-stone-500 mb-8 max-w-xs mx-auto">
                    Cảm ơn Quý nhà đầu tư đã quan tâm. Bộ phận tư vấn của chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.
                  </p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="px-8 py-3 bg-emerald-50 text-emerald-800 font-bold rounded-xl hover:bg-emerald-100 transition-colors"
                  >
                    Gửi đăng ký khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="bg-white text-stone-800 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500"></div>
                  <h3 className="text-2xl font-bold text-emerald-900 mb-2">Đăng ký Nhận tư vấn</h3>
                  <p className="text-stone-500 text-sm mb-8">Vui lòng điền đầy đủ thông tin bên dưới.</p>
                  
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col">
                        <label className="text-sm font-bold text-stone-700 mb-1.5">Họ và tên <span className="text-red-500">*</span></label>
                        <input required type="text" className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="Nguyễn Văn A" />
                      </div>
                      <div className="flex flex-col">
                        <label className="text-sm font-bold text-stone-700 mb-1.5">Số điện thoại <span className="text-red-500">*</span></label>
                        <input required type="tel" className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="0912..." />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <label className="text-sm font-bold text-stone-700 mb-1.5">Email <span className="text-red-500">*</span></label>
                      <input required type="email" className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="email@example.com" />
                    </div>
                    <div className="flex flex-col">
                       <label className="text-sm font-bold text-stone-700 mb-1.5">Lĩnh vực quan tâm</label>
                       <div className="relative">
                         <select className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none appearance-none cursor-pointer transition-all">
                           <option>Bất động sản nghỉ dưỡng (Biệt thự/Villas)</option>
                           <option>Đầu tư Dịch vụ du lịch & Lữ hành</option>
                           <option>Hợp tác phát triển Hạ tầng</option>
                           <option>Shophouse thương mại</option>
                         </select>
                         <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                           <ArrowRight className="w-4 h-4 text-stone-400 rotate-90" />
                         </div>
                       </div>
                    </div>
                    <div className="flex flex-col">
                      <label className="text-sm font-bold text-stone-700 mb-1.5">Ghi chú thêm</label>
                      <textarea rows={3} className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none transition-all" placeholder="Ngân sách dự kiến, thời gian mong muốn tư vấn..."></textarea>
                    </div>
                    <button 
                      type="submit" 
                      disabled={formStatus === 'submitting'}
                      className="w-full bg-emerald-800 hover:bg-emerald-900 disabled:bg-stone-400 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 mt-2 flex items-center justify-center gap-2"
                    >
                      {formStatus === 'submitting' ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" /> Đang gửi...
                        </>
                      ) : (
                        <>
                          Gửi yêu cầu tư vấn <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                    <p className="text-xs text-stone-400 text-center mt-2">
                      Thông tin của bạn được bảo mật tuyệt đối theo chính sách quyền riêng tư.
                    </p>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-6 mt-20 pt-10 border-t border-emerald-800/50">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-emerald-300 text-sm text-center md:text-left">
            <p className="font-bold text-white mb-1">CÔNG TY CỔ PHẦN ĐẦU TƯ DU LỊCH HƯƠNG SƠN</p>
            © 2024 Huong Son Investment. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-400 hover:bg-amber-500 hover:text-white transition-all transform hover:scale-110"><Facebook className="w-5 h-5"/></a>
            <a href="#" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-400 hover:bg-amber-500 hover:text-white transition-all transform hover:scale-110"><Instagram className="w-5 h-5"/></a>
            <a href="#" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-400 hover:bg-amber-500 hover:text-white transition-all transform hover:scale-110"><Youtube className="w-5 h-5"/></a>
          </div>
        </div>
      </div>
    </section>
  );
};