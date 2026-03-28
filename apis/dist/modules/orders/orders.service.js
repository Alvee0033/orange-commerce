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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const in_memory_database_service_1 = require("../../infrastructure/database/in-memory-database.service");
let OrdersService = class OrdersService {
    db;
    constructor(db) {
        this.db = db;
    }
    findAll(userId) {
        return userId ? this.db.orders.filter((order) => order.userId === userId) : this.db.orders;
    }
    findOne(id) {
        const order = this.db.orders.find((entry) => entry.id === id || entry.orderNumber === id);
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        return order;
    }
    create(payload) {
        const cart = this.db.carts.find((entry) => entry.userId === payload.userId);
        if (!cart || cart.items.length === 0) {
            throw new common_1.BadRequestException('Cart is empty');
        }
        const subtotal = Number(cart.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0).toFixed(2));
        const coupon = payload.couponCode
            ? this.db.coupons.find((entry) => entry.code === payload.couponCode && entry.isActive)
            : undefined;
        const discount = coupon
            ? coupon.type === 'percentage'
                ? Number(((subtotal * coupon.value) / 100).toFixed(2))
                : coupon.value
            : 0;
        const shippingFee = subtotal >= 500 ? 0 : 20;
        const total = Number((subtotal - discount + shippingFee).toFixed(2));
        for (const item of cart.items) {
            const product = this.db.products.find((entry) => entry.id === item.productId);
            if (!product || product.inventory < item.quantity) {
                throw new common_1.BadRequestException(`Inventory unavailable for product ${item.productId}`);
            }
            product.inventory -= item.quantity;
        }
        const order = {
            id: `ord_${(0, crypto_1.randomUUID)()}`,
            orderNumber: `OC-${Date.now()}`,
            userId: payload.userId,
            items: [...cart.items],
            subtotal,
            discount,
            shippingFee,
            total,
            status: 'confirmed',
            paymentStatus: 'pending',
            shipmentStatus: 'pending',
            couponCode: payload.couponCode,
            shippingAddress: payload.shippingAddress,
            createdAt: new Date().toISOString(),
        };
        this.db.orders.push(order);
        cart.items = [];
        cart.updatedAt = new Date().toISOString();
        return order;
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [in_memory_database_service_1.InMemoryDatabaseService])
], OrdersService);
