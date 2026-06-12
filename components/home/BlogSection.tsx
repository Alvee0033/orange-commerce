import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const BlogSection = () => {
  const posts = [
    {
      id: 1,
      title: "iPhone 17 Pro Max vs Samsung S25 Ultra: The Ultimate Comparison",
      category: "Review",
      date: "Oct 12, 2026",
      image: "/images/blog/compare.png"
    },
    {
      id: 2,
      title: "Top 10 Best Laptops for Students in Bangladesh (2026)",
      category: "Guide",
      date: "Oct 08, 2026",
      image: "/images/blog/laptop.png"
    },
    {
      id: 3,
      title: "Everything You Need to Know About the New Snapdragon 9 Elite",
      category: "News",
      date: "Oct 05, 2026",
      image: "/images/blog/chip.png"
    }
  ];

  return (
    <section className="py-10 bg-zinc-50/50 border-b border-zinc-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 border-b border-zinc-100 pb-5">
          <div>
            <span className="text-[10px] font-black tracking-[0.25em] text-primary uppercase block mb-1">
              Tech insights
            </span>
            <h2 className="text-2xl md:text-4.5xl font-heading font-black text-zinc-900 tracking-tight leading-none">
              Latest from <span className="text-primary italic">Our Blog</span>
            </h2>
          </div>
          <Link 
            href="/blog" 
            className="flex items-center gap-1.5 text-zinc-900 hover:text-primary font-bold text-xs uppercase tracking-widest transition-colors"
          >
            SEE ALL POSTS <ChevronRight size={14} className="stroke-[2.5]" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link 
              key={post.id} 
              href={`/blog/${post.id}`}
              className="group bg-white rounded-3xl overflow-hidden border border-zinc-200/50 hover:border-primary/20 shadow-[0_4px_15px_-5px_rgba(0,0,0,0.02)] hover:shadow-xl hover:shadow-zinc-200/40 transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden bg-zinc-100">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary/95 hover:bg-primary-dark font-black text-[9px] uppercase tracking-wider px-2.5 py-0.5 border border-white/10 rounded-lg shadow-md">
                    {post.category}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-extrabold mb-3 uppercase tracking-wider">
                  <Calendar size={12} className="text-primary stroke-[2.5]" />
                  {post.date}
                </div>
                <h3 className="text-lg font-heading font-bold text-zinc-900 group-hover:text-primary transition-colors leading-snug mb-4 line-clamp-2">
                  {post.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-primary text-xs font-black uppercase tracking-wider group-hover:text-primary-dark transition-colors">
                  Read More <ChevronRight size={12} className="stroke-[2.5] transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
