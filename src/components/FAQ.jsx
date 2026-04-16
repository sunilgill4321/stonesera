import { useState } from 'react';
import Button from '../components/Button';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const faqs = [
    { q: "What is Stonesera?", a: "Stonesera is a dedicated growth partnership system designed exclusively for marble, granite, and quartz showrooms to drive high-ticket footfall and automate local lead capture." },
    { q: "What support options are available?", a: "We provide 24/7 dedicated support via WhatsApp, phone, and standard email ticketing for all active showroom partners." },
    { q: "How secure is the platform?", a: "Extremely secure. All our integrations utilize enterprise-grade encryption to ensure your lead data and internal pipeline remain completely confidential and secure." },
    { q: "Is training provided?", a: "Yes. Our team conducts full onboarding to train your staff on how exactly to use our follow-up tools to maximize closing rates." },
    { q: "Can I access it on mobile devices?", a: "Absolutely. Our entire lead management and pipeline system integrates directly into mobile infrastructure so you can track walk-ins and deal flow on the go." },
    { q: "Can I try before purchasing?", a: "We offer an initial deep-dive market analysis safely upfront. You can book a consultation to see exactly how our system maps to your specific showroom floor." }
  ];

  return (
    <section className="bg-[#0a0a0a] border-y border-white/5 relative py-28 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1586521995568-39abaa0c2311?q=80&w=2070&auto=format&fit=crop')] mix-blend-overlay"></div>
      
      <div className="container mx-auto px-6 max-w-[1000px] flex flex-col items-center relative z-10">
        
        <h2 className="text-4xl md:text-5xl font-sans font-bold text-white mb-4 tracking-tight relative">
          Frequently Asked Questions
          <span className="block w-12 h-1 bg-accent-green absolute -bottom-3 left-1/2 transform -translate-x-1/2"></span>
        </h2>
        <p className="text-gray-400 text-center mt-6 mb-16 text-lg font-light">Find answers to common questions about the Stonesera growth system</p>
        
        <div className="flex flex-col gap-4 w-full mb-16">
           {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div 
                   key={idx} 
                   onClick={() => toggleFaq(idx)}
                   className={`border rounded-lg overflow-hidden flex flex-col transition-all cursor-pointer bg-[#111111]/80 backdrop-blur-md ${
                     isOpen ? 'border-accent-green shadow-[0_0_15px_rgba(37,211,102,0.1)]' : 'border-white/10 shadow-sm hover:border-white/30'
                   }`}
                >
                    <div className="p-6 flex justify-between items-center z-10 select-none">
                      <h3 className="font-semibold text-[17px] text-white">{faq.q}</h3>
                      <ChevronDown size={20} className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-accent-green' : 'text-gray-500 group-hover:text-white'}`} />
                    </div>
                    
                    <div 
                      className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${
                        isOpen ? 'max-h-48' : 'max-h-0'
                      }`}
                    >
                      <div className="p-6 pt-0 border-t border-white/5 text-gray-400 leading-relaxed font-light mt-1">
                        {faq.a}
                      </div>
                    </div>
                </div>
              );
           })}
        </div>

        <div className="text-center bg-[#1a1a1a] p-10 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/10 w-full max-w-2xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-green via-[#128C7E] to-accent-green"></div>
           <p className="text-xl text-white font-medium mb-8">Still have questions holding you back?</p>
           <Button variant="primary" to="/contact" className="px-10 py-4 text-base shadow-lg hover:shadow-accent-green/20">Book a Strategy Session</Button>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
