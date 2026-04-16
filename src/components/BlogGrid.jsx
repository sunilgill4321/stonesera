import { CalendarDays, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BlogGrid = () => {
    return (
        <section className="bg-[#111111] py-32 text-white relative">
            <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1588628566587-25e6488d01d4?q=80&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            
            <div className="container mx-auto px-6 max-w-[1200px] flex flex-col items-center relative z-10">
                
                <h2 className="text-4xl md:text-5xl font-sans font-bold mb-4 tracking-tight relative text-white">
                    Industry Insights
                    <span className="block w-12 h-1 bg-accent-green absolute -bottom-3 left-1/2 transform -translate-x-1/2"></span>
                </h2>
                <p className="text-gray-400 text-center mt-6 mb-16 text-lg font-light max-w-2xl">
                    Explore high-tier strategies and software optimization techniques entirely dedicated to growing your legacy stone business.
                </p>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 w-full">
                    
                    {/* Left Featured Article */}
                    <Link to="/blog/software-transforming-marble" className="xl:col-span-5 bg-[#1a1a1a] border border-white/10 rounded-xl overflow-hidden shadow-2xl hover:-translate-y-2 hover:border-accent-green/50 hover:shadow-accent-green/10 transition-all duration-300 flex flex-col group h-full">
                        <div className="h-64 w-full overflow-hidden relative">
                           <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent z-10"></div>
                           <img src="/images/service_funnel_1776063626714.png" alt="Analytics Software" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="p-8 pt-0 flex flex-col flex-grow relative z-20 -mt-8">
                            <div className="bg-accent-green text-[#111111] text-xs uppercase tracking-widest font-bold py-1.5 px-4 rounded w-max mb-6 shadow-md">
                                Featured
                            </div>
                            <h3 className="text-3xl font-sans font-bold text-white leading-[1.2] mb-4 tracking-tight group-hover:text-accent-green transition-colors">
                                How Digital Software is Transforming the Marble Industry
                            </h3>
                            <p className="text-gray-400 font-light leading-relaxed mb-8 flex-grow">
                                Discover how modern centralized solutions help showroom floors immediately streamline lead tracking, automate massive quote follow-ups, and ultimately boost efficiency.
                            </p>
                            <span className="flex items-center gap-2 font-bold text-[15px] text-white group-hover:text-accent-green transition-colors mt-auto uppercase tracking-wide">
                                Read Full Article <ArrowRight size={18} />
                            </span>
                        </div>
                    </Link>

                    {/* Right Articles */}
                    <div className="xl:col-span-7 flex flex-col gap-6">
                        {/* Article 1 */}
                        <Link to="/blog/top-5-revenue-challenges" className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 shadow-xl hover:-translate-x-2 hover:border-white/30 transition-all duration-300 flex flex-col sm:flex-row gap-6 justify-between h-full group">
                            <div className="hidden sm:block w-32 h-32 rounded-lg py-2 flex-shrink-0 overflow-hidden bg-black">
                               <img src="/images/service_attract_alt_1776063814592.png" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" alt="Thumb" />
                            </div>
                            <div className="flex flex-col h-full justify-center w-full">
                                <h4 className="text-xl md:text-2xl font-bold font-sans text-white mb-3 group-hover:text-accent-green transition-colors leading-snug">Top 5 Revenue Challenges in the Marble Business</h4>
                                <p className="text-gray-400 text-[15px] font-light mb-4">Uncover the massive operational blockades causing showrooms to hemorrhage buyers entirely.</p>
                                <div className="flex justify-between items-center mt-auto border-t border-white/10 pt-4">
                                    <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold tracking-wider uppercase"><CalendarDays size={14} /> April 5, 2026</div>
                                    <span className="flex items-center gap-1 font-bold text-xs uppercase tracking-widest text-white group-hover:text-accent-green transition-colors">
                                        Read <ArrowRight size={14} className="ml-1" />
                                    </span>
                                </div>
                            </div>
                        </Link>

                        {/* Article 2 */}
                        <Link to="/blog/why-marble-traders-need-software" className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 shadow-xl hover:-translate-x-2 hover:border-white/30 transition-all duration-300 flex flex-col sm:flex-row gap-6 justify-between h-full group">
                            <div className="hidden sm:block w-32 h-32 rounded-lg py-2 flex-shrink-0 overflow-hidden bg-black">
                               <img src="/images/hero_contact_1776063608871.png" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" alt="Thumb" />
                            </div>
                            <div className="flex flex-col h-full justify-center w-full">
                                <h4 className="text-xl md:text-2xl font-bold font-sans text-white mb-3 group-hover:text-accent-green transition-colors leading-snug">Why Marble Traders Need Absolute Follow-Up Software</h4>
                                <p className="text-gray-400 text-[15px] font-light mb-4">A handshake on the showroom floor means nothing without an automated system driving urgency.</p>
                                <div className="flex justify-between items-center mt-auto border-t border-white/10 pt-4">
                                    <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold tracking-wider uppercase"><CalendarDays size={14} /> April 2, 2026</div>
                                    <span className="flex items-center gap-1 font-bold text-xs uppercase tracking-widest text-white group-hover:text-accent-green transition-colors">
                                        Read <ArrowRight size={14} className="ml-1" />
                                    </span>
                                </div>
                            </div>
                        </Link>

                        {/* Article 3 */}
                        <Link to="/blog/locking-premium-deal" className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 shadow-xl hover:-translate-x-2 hover:border-white/30 transition-all duration-300 flex flex-col sm:flex-row gap-6 justify-between h-full group">
                            <div className="hidden sm:block w-32 h-32 rounded-lg py-2 flex-shrink-0 overflow-hidden bg-black">
                               <img src="/images/service_convert_alt_1776063831225.png" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" alt="Thumb" />
                            </div>
                            <div className="flex flex-col h-full justify-center w-full">
                                <h4 className="text-xl md:text-2xl font-bold font-sans text-white mb-3 group-hover:text-accent-green transition-colors leading-snug">Locking the Premium Deal Over Coffee</h4>
                                <p className="text-gray-400 text-[15px] font-light mb-4">Avoid losing high-margin architectural deals with a perfectly structured closing sequence.</p>
                                <div className="flex justify-between items-center mt-auto border-t border-white/10 pt-4">
                                    <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold tracking-wider uppercase"><CalendarDays size={14} /> March 30, 2026</div>
                                    <span className="flex items-center gap-1 font-bold text-xs uppercase tracking-widest text-white group-hover:text-accent-green transition-colors">
                                        Read <ArrowRight size={14} className="ml-1" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    </div>
                    
                </div>
            </div>
        </section>
    );
};

export default BlogGrid;
