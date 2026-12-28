import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { Types } from 'mongoose';
import { ParseObjectIdPipe } from '../common/pipes/parse-object-id.pipe';
import { CommunitiesService } from './communities.service';
import { AddMemberDto } from './dto/add-member.dto';
import { CreateCommunityDto } from './dto/create-community.dto';

@Controller('api/communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Post()
  create(@Body() dto: CreateCommunityDto) {
    return this.communitiesService.create(dto);
  }

  @Get()
  search(@Query('q') q?: string) {
    return this.communitiesService.search(q);
  }

  @Post(':id/members')
  addMember(
    @Param('id', ParseObjectIdPipe) communityId: Types.ObjectId,
    @Body() dto: AddMemberDto,
  ) {
    return this.communitiesService.addMember(communityId, dto);
  }
}
