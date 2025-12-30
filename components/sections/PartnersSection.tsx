import React from 'react';
import { Briefcase } from 'lucide-react';
import { Reveal } from '../Reveal';

export const PartnersSection: React.FC = () => {
  return (
    <section id="partners" className="py-20 bg-emerald-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
         <div className="text-center mb-12">
           <Reveal>
             <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Đối Tác Chiến Lược</h2>
             <p className="text-emerald-200">Chúng tôi tự hào đồng hành cùng những thương hiệu hàng đầu.</p>
           </Reveal>
         </div>
         
         <Reveal delay={0.2}>
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-70">
             {['VinGroup', 'Sun Group', 'Marriott', 'Accor', 'BIDV', 'Coteccons'].map((partner, idx) => (
               <div key={idx} className="flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 hover:opacity-100 hover:scale-105 cursor-pointer">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-3">
                     <Briefcase className="w-8 h-8 text-amber-400" />
                  </div>
                  <span className="font-bold text-lg text-center">{partner}</span>
               </div>
             ))}
           </div>
         </Reveal>
      </div>
    </section>
  );
};