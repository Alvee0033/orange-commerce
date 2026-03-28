"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryDatabaseService = void 0;
const common_1 = require("@nestjs/common");
const seed_data_1 = require("./seed-data");
let InMemoryDatabaseService = class InMemoryDatabaseService {
    users = [...seed_data_1.seededUsers];
    brands = [...seed_data_1.seededBrands];
    categories = [...seed_data_1.seededCategories];
    products = [...seed_data_1.seededProducts];
    carts = [];
    orders = [];
    paymentIntents = [];
    shipments = [];
    coupons = [...seed_data_1.seededCoupons];
};
exports.InMemoryDatabaseService = InMemoryDatabaseService;
exports.InMemoryDatabaseService = InMemoryDatabaseService = __decorate([
    (0, common_1.Injectable)()
], InMemoryDatabaseService);
