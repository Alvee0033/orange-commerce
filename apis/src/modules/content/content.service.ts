import { Injectable, NotFoundException } from '@nestjs/common';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  coverImage: string;
}

@Injectable()
export class ContentService {
  private readonly posts: BlogPost[] = [
    {
      id: 'smartphone-camera-guide',
      title: 'Smartphone Camera Comparison: Which One Wins in 2026?',
      excerpt: 'A practical, no-hype comparison of flagship camera systems for everyday use.',
      content:
        'We tested camera performance across daylight, low-light, and video stabilization scenarios. The winner depends on your use case: creators should prioritize video consistency while casual users should value point-and-shoot speed and color science.',
      category: 'Guides',
      author: 'Orange Editorial',
      publishedAt: '2026-01-11T10:00:00.000Z',
      coverImage: 'https://placehold.co/1200x700/FF6B00/ffffff?text=Camera+Guide',
    },
    {
      id: 'laptop-buying-guide',
      title: 'How to Choose a Laptop for Work, Study, and Gaming',
      excerpt: 'A clear framework to pick the right CPU, RAM, storage, and display setup.',
      content:
        'Start with your primary workload and budget, then allocate spending to the components that change daily experience: display, keyboard, and battery. For gaming, GPU thermal performance is often more important than peak benchmark scores.',
      category: 'Buying Guide',
      author: 'Orange Editorial',
      publishedAt: '2026-02-03T08:30:00.000Z',
      coverImage: 'https://placehold.co/1200x700/1A1A1A/ffffff?text=Laptop+Guide',
    },
    {
      id: 'tech-trends-2026',
      title: 'Top Tech Trends Reshaping Consumer Electronics in 2026',
      excerpt: 'From on-device AI to battery innovation, here is what actually matters.',
      content:
        'The strongest trend this year is practical AI integration that improves camera, search, and battery behavior without adding complexity. Consumers are also prioritizing repairability and long-term software support more than before.',
      category: 'News',
      author: 'Orange Editorial',
      publishedAt: '2026-03-19T13:15:00.000Z',
      coverImage: 'https://placehold.co/1200x700/FF9500/ffffff?text=Tech+Trends',
    },
  ];

  listBlogPosts() {
    return this.posts;
  }

  getBlogPostById(id: string) {
    const post = this.posts.find((entry) => entry.id === id);
    if (!post) {
      throw new NotFoundException('Blog post not found');
    }
    return post;
  }
}
