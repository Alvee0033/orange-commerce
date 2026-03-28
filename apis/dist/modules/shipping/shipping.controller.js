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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShippingController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_shipment_dto_1 = require("./dto/create-shipment.dto");
const shipping_service_1 = require("./shipping.service");
let ShippingController = class ShippingController {
    shippingService;
    constructor(shippingService) {
        this.shippingService = shippingService;
    }
    getRates(orderValue) {
        return this.shippingService.getRates(Number(orderValue ?? 0));
    }
    track(trackingNumber) {
        return this.shippingService.trackShipment(trackingNumber);
    }
    createShipment(payload) {
        return this.shippingService.createShipment(payload);
    }
};
exports.ShippingController = ShippingController;
__decorate([
    (0, common_1.Get)('rates'),
    __param(0, (0, common_1.Query)('orderValue')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShippingController.prototype, "getRates", null);
__decorate([
    (0, common_1.Get)('track'),
    __param(0, (0, common_1.Query)('trackingNumber')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShippingController.prototype, "track", null);
__decorate([
    (0, common_1.Post)('shipments'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_shipment_dto_1.CreateShipmentDto]),
    __metadata("design:returntype", void 0)
], ShippingController.prototype, "createShipment", null);
exports.ShippingController = ShippingController = __decorate([
    (0, swagger_1.ApiTags)('shipping'),
    (0, common_1.Controller)({ path: 'shipping', version: '1' }),
    __metadata("design:paramtypes", [shipping_service_1.ShippingService])
], ShippingController);
