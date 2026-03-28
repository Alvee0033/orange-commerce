"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seededCoupons = exports.seededProducts = exports.seededCategories = exports.seededBrands = exports.seededUsers = void 0;
exports.seededUsers = [
    {
        id: 'usr_admin_001',
        firstName: 'Orange',
        lastName: 'Admin',
        email: 'admin@orange.local',
        password: 'admin123',
        role: 'admin',
        createdAt: new Date().toISOString(),
    },
    {
        id: 'usr_customer_001',
        firstName: 'Ava',
        lastName: 'Rahman',
        email: 'ava@orange.local',
        password: 'customer123',
        role: 'customer',
        createdAt: new Date().toISOString(),
    },
];
exports.seededBrands = [
    { id: 'brand_apple', name: 'Apple', slug: 'apple' },
    { id: 'brand_sony', name: 'Sony', slug: 'sony' },
];
exports.seededCategories = [
    { id: 'cat_smartphones', name: 'Smartphones', slug: 'smartphones' },
    { id: 'cat_audio', name: 'Audio', slug: 'audio' },
];
exports.seededProducts = [
    {
        id: 'prd_iphone_15',
        name: 'iPhone 15 Pro',
        slug: 'iphone-15-pro',
        sku: 'APL-IP15P',
        description: 'Flagship smartphone with pro-grade camera system.',
        price: 1299,
        currency: 'USD',
        status: 'active',
        brandId: 'brand_apple',
        categoryId: 'cat_smartphones',
        tags: ['smartphone', 'apple', 'premium'],
        inventory: 25,
        createdAt: new Date().toISOString(),
    },
    {
        id: 'prd_wh1000xm5',
        name: 'Sony WH-1000XM5',
        slug: 'sony-wh-1000xm5',
        sku: 'SNY-WH1000XM5',
        description: 'Wireless noise-cancelling headphones.',
        price: 399,
        currency: 'USD',
        status: 'active',
        brandId: 'brand_sony',
        categoryId: 'cat_audio',
        tags: ['audio', 'headphones', 'sony'],
        inventory: 60,
        createdAt: new Date().toISOString(),
    },
];
exports.seededCoupons = [
    { code: 'WELCOME10', type: 'percentage', value: 10, isActive: true, minOrderAmount: 100 },
    { code: 'SAVE25', type: 'fixed', value: 25, isActive: true, minOrderAmount: 300 },
];
