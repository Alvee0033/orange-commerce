import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { ContentService } from './content.service';

@ApiTags('content')
@Controller({ path: 'content', version: '1' })
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get('blog')
  listBlogPosts() {
    return this.contentService.listBlogPosts();
  }

  @Get('blog/:id')
  getBlogPostById(@Param('id') id: string) {
    return this.contentService.getBlogPostById(id);
  }
}
