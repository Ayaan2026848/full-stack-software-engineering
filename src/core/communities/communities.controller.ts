import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Query } from '@nestjs/common';
import { CommunitiesService } from './communities.service';
import type { Community } from './community.type';
import { CreateCommunityDto } from './community.type';

@Controller('api/communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  findAll(@Query('search') search?: string): Community[] {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Community {
    return this.communitiesService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createCommunityDto: CreateCommunityDto): Community {
    return this.communitiesService.create(createCommunityDto);
  }
}
