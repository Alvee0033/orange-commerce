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
      image: "https://placehold.co/600x400/FF6B00/white?text=Comparison"
    },
    {
      id: 2,
      title: "Top 10 Best Laptops for Students in Bangladesh (2026)",
      category: "Guide",
      date: "Oct 08, 2026",
      image: "https://placehold.co/600x400/1A1A1A/white?text=Laptop+Guide"
    },
    {
      id: 3,
      title: "Everything You Need to Know About the New Snapdragon 9 Elite",
      category: "News",
      date: "Oct 05, 2026",
      image: "https://placehold.co/600x400/FF9500/white?text=Tech+News"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-heading font-extrabold text-dark tracking-tight mb-2">
              Latest from <span className="text-primary">Our Blog</span>
            </h2>
            <p className="text-gray font-medium">Tech reviews, guides, and latest gadget news.</p>
          </div>
          <Link 
            href="/blog" 
            className="flex items-center gap-2 text-primary font-bold hover:translate-x-1 transition-transform"
          >
            SEE ALL POSTS <ChevronRight size={18} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link 
              key={post.id} 
              href={`/blog/${post.id}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg shadow-black/5 hover:shadow-xl transition-all"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary hover:bg-primary-dark font-bold text-xs uppercase px-3 py-1">
                    {post.category}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-gray-500 font-bold mb-3 uppercase tracking-wider">
                  <Calendar size={14} className="text-primary" />
                  {post.date}
                </div>
                <h3 className="text-xl font-bold text-dark group-hover:text-primary transition-colors leading-tight mb-4">
                  {post.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-bold border-b-2 border-transparent group-hover:border-primary transition-all">
                  Read More <ChevronRight size={14} />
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
