import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { Community } from './community.type';
import { CreateCommunityDto } from './community.type';

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [
    { id: '1', name: 'Full-Stack Builders', description: 'Share project architecture, APIs, and frontend tips.', type: 'public', createdAt: new Date().toISOString() },
  ];

  findAll(search?: string): Community[] {
    if (!search || !search.trim()) return this.communities;
    const q = search.trim().toLowerCase();
    return this.communities.filter((c) => c.name.toLowerCase().includes(q));
  }

  findOne(id: string): Community {
    const found = this.communities.find((c) => c.id === id);
    if (!found) throw new NotFoundException(`Community with id "${id}" not found`);
    return found;
  }

  create(dto: CreateCommunityDto): Community {
    const item: Community = { id: randomUUID(), name: dto.name, description: dto.description, type: dto.type, createdAt: new Date().toISOString() };
    this.communities.push(item);
    return item;
  }
}
