"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunitiesService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let CommunitiesService = class CommunitiesService {
    communities = [
        { id: '1', name: 'Full-Stack Builders', description: 'Share project architecture, APIs, and frontend tips.', type: 'public', createdAt: new Date().toISOString() },
    ];
    findAll(search) {
        if (!search || !search.trim())
            return this.communities;
        const q = search.trim().toLowerCase();
        return this.communities.filter((c) => c.name.toLowerCase().includes(q));
    }
    findOne(id) {
        const found = this.communities.find((c) => c.id === id);
        if (!found)
            throw new common_1.NotFoundException(`Community with id "${id}" not found`);
        return found;
    }
    create(dto) {
        const item = { id: (0, crypto_1.randomUUID)(), name: dto.name, description: dto.description, type: dto.type, createdAt: new Date().toISOString() };
        this.communities.push(item);
        return item;
    }
};
exports.CommunitiesService = CommunitiesService;
exports.CommunitiesService = CommunitiesService = __decorate([
    (0, common_1.Injectable)()
], CommunitiesService);
//# sourceMappingURL=communities.service.js.map