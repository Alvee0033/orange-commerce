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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const in_memory_database_service_1 = require("../../infrastructure/database/in-memory-database.service");
let AuthService = class AuthService {
    db;
    constructor(db) {
        this.db = db;
    }
    register(payload) {
        const existing = this.db.users.find((user) => user.email === payload.email);
        if (existing) {
            throw new common_1.ConflictException('User already exists');
        }
        const user = {
            id: `usr_${(0, crypto_1.randomUUID)()}`,
            role: 'customer',
            createdAt: new Date().toISOString(),
            ...payload,
        };
        this.db.users.push(user);
        return this.issueTokens(user.id, user.email, user.role);
    }
    login(payload) {
        const user = this.db.users.find((entry) => entry.email === payload.email && entry.password === payload.password);
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return this.issueTokens(user.id, user.email, user.role);
    }
    issueTokens(userId, email, role) {
        const accessToken = Buffer.from(`${userId}:${email}:${role}:access`).toString('base64url');
        const refreshToken = Buffer.from(`${userId}:${email}:${role}:refresh`).toString('base64url');
        return {
            userId,
            role,
            accessToken,
            refreshToken,
            expiresIn: 3600,
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [in_memory_database_service_1.InMemoryDatabaseService])
], AuthService);
