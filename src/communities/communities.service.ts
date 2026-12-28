import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from '../users/schemas/user.schema';
import { AddMemberDto } from './dto/add-member.dto';
import { CreateCommunityDto } from './dto/create-community.dto';
import { Community, CommunityDocument } from './schemas/community.schema';
import { Membership, MembershipDocument } from './schemas/membership.schema';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name)
    private readonly communityModel: Model<CommunityDocument>,
    @InjectModel(Membership.name)
    private readonly membershipModel: Model<MembershipDocument>,
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  private toSlug(name: string): string {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async create(dto: CreateCommunityDto) {
    const creatorId = new Types.ObjectId(dto.userId);
    const creatorExists = await this.userModel.exists({ _id: creatorId });
    if (!creatorExists) {
      throw new NotFoundException(`User ${dto.userId} not found`);
    }

    const community = await this.communityModel.create({
      name: dto.name,
      slug: this.toSlug(dto.name),
      description: dto.description ?? '',
      createdBy: creatorId,
    });

    const membership = await this.membershipModel.create({
      communityId: community._id,
      userId: creatorId,
      role: 'admin',
    });

    return { community, membership };
  }

  async addMember(communityId: Types.ObjectId, dto: AddMemberDto) {
    const userId = new Types.ObjectId(dto.userId);

    const [communityExists, userExists] = await Promise.all([
      this.communityModel.exists({ _id: communityId }),
      this.userModel.exists({ _id: userId }),
    ]);

    if (!communityExists) {
      throw new NotFoundException(`Community ${communityId.toString()} not found`);
    }
    if (!userExists) {
      throw new NotFoundException(`User ${dto.userId} not found`);
    }

    return this.membershipModel.create({
      communityId,
      userId,
      role: 'member',
    });
  }

  async search(query?: string) {
    if (!query?.trim()) {
      return this.communityModel.find().sort({ createdAt: -1 }).exec();
    }
    return this.communityModel
      .find({ $text: { $search: query.trim() } })
      .exec();
  }
}
