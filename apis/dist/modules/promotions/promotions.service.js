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
exports.PromotionsService = void 0;
const common_1 = require("@nestjs/common");
const in_memory_database_service_1 = require("../../infrastructure/database/in-memory-database.service");
let PromotionsService = class PromotionsService {
    db;
    constructor(db) {
        this.db = db;
    }
    listCoupons() {
        return this.db.coupons;
    }
    validateCoupon(payload) {
        const coupon = this.db.coupons.find((entry) => entry.code === payload.code);
        if (!coupon) {
            throw new common_1.NotFoundException('Coupon not found');
        }
        if (!coupon.isActive) {
            throw new common_1.BadRequestException('Coupon is inactive');
        }
        if (payload.orderAmount < coupon.minOrderAmount) {
            throw new common_1.BadRequestException('Order amount does not meet coupon minimum');
        }
        const discount = coupon.type === 'percentage'
            ? Number(((payload.orderAmount * coupon.value) / 100).toFixed(2))
            : coupon.value;
        return {
            valid: true,
            coupon,
            discount,
        };
    }
};
exports.PromotionsService = PromotionsService;
exports.PromotionsService = PromotionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [in_memory_database_service_1.InMemoryDatabaseService])
], PromotionsService);
