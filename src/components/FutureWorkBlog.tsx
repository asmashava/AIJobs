import React from 'react';
import { Calendar, ArrowRight, User, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockPosts = [
  {
    id: 1,
    title: "Navigating the New Era of Large Language Models in Enterprise DevOps",
    category: "Technology",
    date: "April 15, 2026",
    author: "Kaziwai Engineering Team",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
    excerpt: "Integrating LLMs into your CI/CD pipeline is no longer optional. Discover how AI transforms deployment speeds and error remediation.",
    path: "/blog/llms-in-enterprise-devops"
  },
  {
    id: 2,
    title: "Kaziwai LLC at Global IT Summit Expo 2026",
    category: "Events",
    date: "March 28, 2026",
    author: "PR Department",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    excerpt: "We were thrilled to showcase kJobs at the recent Global IT Summit. Our keynote covered the shift to algorithmic recruitment and verifiable credentials.",
    path: "/blog/kaziwai-global-it-summit-2026"
  },
  {
    id: 3,
    title: "PostgreSQL Tuning Strategies for High-Concurrency E-Commerce",
    category: "Engineering",
    date: "February 12, 2026",
    author: "DB Architecture Team",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    excerpt: "A deep dive into indexing strategies and connection pooling configurations that powered kPOS through massive Black Friday workloads.",
    path: "/blog/postgresql-tuning-ecommerce"
  }
];

export function FutureWorkBlog() {
  return (
    <div className="w-full bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/" state={{ skipSplash: true }} className="inline-flex items-center gap-2 text-slate-500 hover:text-[#D12B2E] transition-colors font-medium mb-8">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#D12B2E] mb-4">Tech News & Sociable Events</h1>
          <div className="h-1 w-20 bg-yellow-400 mx-auto rounded-full mb-6 relative"></div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
            Stay updated with Kaziwai LLC’s latest insights on software engineering, IT consulting trends, and our public events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockPosts.map(post => (
            <article key={post.id} className="bg-white rounded-2xl shadow-sm border-2 border-yellow-400 overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group">
              <div className="h-56 overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-4 left-4">
                  <span className="bg-black text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-yellow-400">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-3 font-medium">
                  <div className="flex items-center gap-1"><Calendar size={14} className="text-yellow-600"/> {post.date}</div>
                  <div className="flex items-center gap-1"><User size={14} className="text-yellow-600"/> {post.author}</div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
                  {post.path ? (
                    <Link to={post.path} className="hover:text-[#D12B2E] transition-colors">{post.title}</Link>
                  ) : (
                    <a href="#" className="hover:text-[#D12B2E] transition-colors">{post.title}</a>
                  )}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>
                <div className="mt-auto">
                  {post.path ? (
                    <Link to={post.path} className="inline-flex items-center gap-2 text-slate-900 font-bold hover:text-[#D12B2E] transition-colors group/link">
                      Read Publication <ArrowRight size={18} className="transform group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <a href="#" className="inline-flex items-center gap-2 text-slate-900 font-bold hover:text-[#D12B2E] transition-colors group/link">
                      Read Publication <ArrowRight size={18} className="transform group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
