import React from 'react';
import { Users, GraduationCap, HeartHandshake } from 'lucide-react';
import { Reveal } from '../Reveal';

export const HumanResourcesSection: React.FC = () => {
  return (
    <section id="hr" className="py-24 bg-white">
      <div className="container mx-auto px-6 text-center">
        <Reveal>
           <span className="text-emerald-600 font-bold uppercase tracking-wider text-sm mb-2 block">Con người là trung tâm</span>
           <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mb-12">Nguồn Nhân Lực Chất Lượng Cao</h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <Reveal delay={0.1}>
             <div className="p-8 rounded-3xl bg-stone-50 border border-stone-100 hover:shadow-lg transition-all text-left h-full">
               <div className="bg-emerald-100 w-14 h-14 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                 <Users className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-bold text-emerald-900 mb-3">Nhân sự địa phương</h3>
               <p className="text-stone-600 mb-6">Ưu tiên tuyển dụng và đào tạo người dân bản địa, những người am hiểu sâu sắc văn hóa và lịch sử vùng đất Hương Sơn.</p>
             </div>
           </Reveal>
           
           <Reveal delay={0.2}>
             <div className="p-8 rounded-3xl bg-stone-50 border border-stone-100 hover:shadow-lg transition-all text-left h-full">
               <div className="bg-emerald-100 w-14 h-14 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                 <GraduationCap className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-bold text-emerald-900 mb-3">Đào tạo chuyên nghiệp</h3>
               <p className="text-stone-600 mb-6">Hợp tác với các trường Cao đẳng Du lịch hàng đầu để tổ chức các khóa đào tạo nghiệp vụ khách sạn, nhà hàng chuẩn 5 sao.</p>
             </div>
           </Reveal>

           <Reveal delay={0.3}>
             <div className="p-8 rounded-3xl bg-stone-50 border border-stone-100 hover:shadow-lg transition-all text-left h-full">
               <div className="bg-emerald-100 w-14 h-14 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                 <HeartHandshake className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-bold text-emerald-900 mb-3">Văn hóa phục vụ</h3>
               <p className="text-stone-600 mb-6">Xây dựng văn hóa phục vụ "Tận tâm - Chuyên nghiệp - Hiếu khách", mang lại sự hài lòng tuyệt đối cho du khách.</p>
             </div>
           </Reveal>
        </div>
      </div>
    </section>
  );
};