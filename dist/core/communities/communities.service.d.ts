import type { Community } from './community.type';
import { CreateCommunityDto } from './community.type';
export declare class CommunitiesService {
    private readonly communities;
    findAll(search?: string): Community[];
    findOne(id: string): Community;
    create(dto: CreateCommunityDto): Community;
}
