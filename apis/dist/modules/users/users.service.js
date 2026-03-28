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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const in_memory_database_service_1 = require("../../infrastructure/database/in-memory-database.service");
let UsersService = class UsersService {
    db;
    constructor(db) {
        this.db = db;
    }
    findAll(query) {
        const search = query.search?.toLowerCase();
        const filtered = this.db.users.filter((user) => {
            if (!search) {
                return true;
            }
            return [user.firstName, user.lastName, user.email].some((value) => value.toLowerCase().includes(search));
        });
        const start = (query.page - 1) * query.limit;
        const data = filtered.slice(start, start + query.limit).map(({ password, ...user }) => user);
        return {
            items: data,
            meta: {
                page: query.page,
                limit: query.limit,
                total: filtered.length,
            },
        };
    }
    findOne(id) {
        const user = this.db.users.find((entry) => entry.id === id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        const { password, ...result } = user;
        return result;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [in_memory_database_service_1.InMemoryDatabaseService])
], UsersService);
