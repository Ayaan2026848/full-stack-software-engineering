import { CommunitiesService } from './communities.service';
import type { Community } from './community.type';
import { CreateCommunityDto } from './community.type';
export declare class CommunitiesController {
    private readonly communitiesService;
    constructor(communitiesService: CommunitiesService);
    findAll(search?: string): Community[];
    findOne(id: string): Community;
    create(createCommunityDto: CreateCommunityDto): Community;
}
