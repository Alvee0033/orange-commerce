"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatalogService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const in_memory_database_service_1 = require("../../infrastructure/database/in-memory-database.service");
let CatalogService = class CatalogService {
    db;
    constructor(db) {
        this.db = db;
    }
    listProducts(query) {
        const search = query.search?.toLowerCase();
        const filtered = this.db.products.filter((product) => {
            if (!search) {
                return true;
            }
            return [product.name, product.sku, product.slug, ...product.tags].some((value) => value.toLowerCase().includes(search));
        });
        const start = (query.page - 1) * query.limit;
        return {
            items: filtered.slice(start, start + query.limit),
            meta: {
                page: query.page,
                limit: query.limit,
                total: filtered.length,
            },
        };
    }
    getProduct(id) {
        const product = this.db.products.find((entry) => entry.id === id || entry.slug === id);
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        return product;
    }
    createBrand(payload) {
        const brand = { id: `brand_${(0, crypto_1.randomUUID)()}`, ...payload };
        this.db.brands.push(brand);
        return brand;
    }
    createCategory(payload) {
        const category = { id: `cat_${(0, crypto_1.randomUUID)()}`, ...payload };
        this.db.categories.push(category);
        return category;
    }
    createProduct(payload) {
        const product = {
            id: `prd_${(0, crypto_1.randomUUID)()}`,
            createdAt: new Date().toISOString(),
            ...payload,
        };
        this.db.products.push(product);
        return product;
    }
    listBrands() {
        return this.db.brands;
    }
    listCategories() {
        return this.db.categories;
    }
};
exports.CatalogService = CatalogService;
exports.CatalogService = CatalogService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [in_memory_database_service_1.InMemoryDatabaseService])
], CatalogService);
