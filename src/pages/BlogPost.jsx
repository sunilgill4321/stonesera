import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays } from 'lucide-react';

const BlogPost = () => {
  const { slug } = useParams();

  // Basic fake article content based on slug
  const title = slug ? slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : "How Digital Software is Transforming the Marble Industry";

  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-[800px]">
        <Link to="/blog" className="flex items-center gap-2 text-primary-dark font-bold hover:text-accent-green transition-colors mb-8 w-max">
            <ArrowLeft size={20} /> Back to Insights
        </Link>
        
        <div className="bg-accent-green text-[#111111] text-xs uppercase tracking-widest font-bold py-1.5 px-4 rounded w-max mb-6">
            Featured
        </div>

        <h1 className="text-4xl md:text-5xl font-sans font-bold text-primary-dark leading-[1.2] tracking-tight mb-6">
           {title}
        </h1>

        <div className="flex items-center gap-4 text-muted font-medium text-sm mb-12 border-b border-subtle pb-8">
            <span className="flex items-center gap-2"><CalendarDays size={16} /> April 14, 2026</span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span>By Stonesera Growth Team</span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span>5 min read</span>
        </div>

        <div className="w-full h-[400px] bg-black rounded-2xl overflow-hidden mb-12 shadow-lg">
           <img src="/images/service_funnel_1776063626714.png" alt="Showroom" className="w-full h-full object-cover opacity-80" />
        </div>

        <div className="prose prose-lg max-w-none text-muted font-light leading-relaxed">
            <p className="text-xl text-primary-dark font-medium mb-8 leading-relaxed">
               The marble and granite industry has historically relied entirely on walk-ins, heavy rolodexes, and raw intuition. However, as the luxury building market scales, relying solely on manual tracking is leaving millions of dollars on the showroom floor.
            </p>
            <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">The Death of Manual Quoting</h2>
            <p className="mb-6">
               When a high-ticket contractor steps onto your floor, they expect a seamless quote. Utilizing modern centralized software ensures that not a single lead drops off the pipeline.
            </p>
            <p className="mb-6">
                By integrating a WhatsApp-first follow-up pipeline, showrooms have drastically reduced the "think about it" window from three weeks to less than 48 hours.
            </p>
            
            <div className="bg-surface-light border-l-4 border-accent-green p-6 my-10 rounded-r-lg">
                <p className="italic text-primary-dark font-medium m-0">"The exact moment we stopped using physical notebooks and plugged into the Stonesera pipeline, our floor staff closed 40% more inventory."</p>
            </div>

            <h2 className="text-2xl font-bold text-primary-dark mt-10 mb-4">Scaling Beyond Footfall</h2>
            <p className="mb-6">
               Growth is no longer about just getting more people through the door. It's about maximizing the revenue yield of every single transaction through aggressive, automated tracking.
            </p>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
