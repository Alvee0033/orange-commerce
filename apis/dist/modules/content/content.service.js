"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentService = void 0;
const common_1 = require("@nestjs/common");
let ContentService = class ContentService {
    posts = [
        {
            id: 'smartphone-camera-guide',
            title: 'Smartphone Camera Comparison: Which One Wins in 2026?',
            excerpt: 'A practical, no-hype comparison of flagship camera systems for everyday use.',
            content: 'We tested camera performance across daylight, low-light, and video stabilization scenarios. The winner depends on your use case: creators should prioritize video consistency while casual users should value point-and-shoot speed and color science.',
            category: 'Guides',
            author: 'Orange Editorial',
            publishedAt: '2026-01-11T10:00:00.000Z',
            coverImage: 'https://placehold.co/1200x700/FF6B00/ffffff?text=Camera+Guide',
        },
        {
            id: 'laptop-buying-guide',
            title: 'How to Choose a Laptop for Work, Study, and Gaming',
            excerpt: 'A clear framework to pick the right CPU, RAM, storage, and display setup.',
            content: 'Start with your primary workload and budget, then allocate spending to the components that change daily experience: display, keyboard, and battery. For gaming, GPU thermal performance is often more important than peak benchmark scores.',
            category: 'Buying Guide',
            author: 'Orange Editorial',
            publishedAt: '2026-02-03T08:30:00.000Z',
            coverImage: 'https://placehold.co/1200x700/1A1A1A/ffffff?text=Laptop+Guide',
        },
        {
            id: 'tech-trends-2026',
            title: 'Top Tech Trends Reshaping Consumer Electronics in 2026',
            excerpt: 'From on-device AI to battery innovation, here is what actually matters.',
            content: 'The strongest trend this year is practical AI integration that improves camera, search, and battery behavior without adding complexity. Consumers are also prioritizing repairability and long-term software support more than before.',
            category: 'News',
            author: 'Orange Editorial',
            publishedAt: '2026-03-19T13:15:00.000Z',
            coverImage: 'https://placehold.co/1200x700/FF9500/ffffff?text=Tech+Trends',
        },
    ];
    listBlogPosts() {
        return this.posts;
    }
    getBlogPostById(id) {
        const post = this.posts.find((entry) => entry.id === id);
        if (!post) {
            throw new common_1.NotFoundException('Blog post not found');
        }
        return post;
    }
};
exports.ContentService = ContentService;
exports.ContentService = ContentService = __decorate([
    (0, common_1.Injectable)()
], ContentService);
