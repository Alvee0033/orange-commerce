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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const in_memory_database_service_1 = require("../../infrastructure/database/in-memory-database.service");
let CartService = class CartService {
    db;
    constructor(db) {
        this.db = db;
    }
    getCart(userId) {
        return this.ensureCart(userId);
    }
    addItem(payload) {
        const product = this.db.products.find((entry) => entry.id === payload.productId);
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        if (product.inventory < payload.quantity) {
            throw new common_1.BadRequestException('Insufficient inventory');
        }
        const cart = this.ensureCart(payload.userId);
        const existingItem = cart.items.find((item) => item.productId === payload.productId);
        if (existingItem) {
            existingItem.quantity += payload.quantity;
        }
        else {
            cart.items.push({
                productId: payload.productId,
                quantity: payload.quantity,
                unitPrice: product.price,
            });
        }
        cart.updatedAt = new Date().toISOString();
        return cart;
    }
    updateItem(payload) {
        const cart = this.ensureCart(payload.userId);
        const item = cart.items.find((entry) => entry.productId === payload.productId);
        if (!item) {
            throw new common_1.NotFoundException('Cart item not found');
        }
        item.quantity = payload.quantity;
        cart.updatedAt = new Date().toISOString();
        return cart;
    }
    removeItem(userId, productId) {
        const cart = this.ensureCart(userId);
        cart.items = cart.items.filter((item) => item.productId !== productId);
        cart.updatedAt = new Date().toISOString();
        return cart;
    }
    clear(userId) {
        const cart = this.ensureCart(userId);
        cart.items = [];
        cart.updatedAt = new Date().toISOString();
        return cart;
    }
    ensureCart(userId) {
        let cart = this.db.carts.find((entry) => entry.userId === userId);
        if (!cart) {
            cart = {
                id: `cart_${(0, crypto_1.randomUUID)()}`,
                userId,
                items: [],
                updatedAt: new Date().toISOString(),
            };
            this.db.carts.push(cart);
        }
        return cart;
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [in_memory_database_service_1.InMemoryDatabaseService])
], CartService);
