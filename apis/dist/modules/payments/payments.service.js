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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const in_memory_database_service_1 = require("../../infrastructure/database/in-memory-database.service");
let PaymentsService = class PaymentsService {
    db;
    constructor(db) {
        this.db = db;
    }
    list() {
        return this.db.paymentIntents;
    }
    createIntent(payload) {
        const order = this.db.orders.find((entry) => entry.id === payload.orderId);
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        const paymentIntent = {
            id: `pay_${(0, crypto_1.randomUUID)()}`,
            orderId: payload.orderId,
            userId: payload.userId,
            amount: payload.amount,
            currency: payload.currency,
            provider: 'mock-stripe',
            status: 'authorized',
            clientSecret: `pi_${(0, crypto_1.randomUUID)()}`,
            createdAt: new Date().toISOString(),
        };
        order.paymentStatus = 'authorized';
        this.db.paymentIntents.push(paymentIntent);
        return paymentIntent;
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [in_memory_database_service_1.InMemoryDatabaseService])
], PaymentsService);
