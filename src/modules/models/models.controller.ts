import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ModelsService } from './models.service';
import { QueryModelsDto } from './dto/query-models.dto';

@ApiTags('Models')
@Controller('models')
export class ModelsController {
  constructor(private readonly modelsService: ModelsService) {}

  @Get()
  @ApiOperation({ summary: 'List all AI models with filters and pagination' })
  @ApiResponse({ status: 200, description: 'List of models' })
  findAll(@Query() query: QueryModelsDto) {
    return this.modelsService.findAll(query);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get model details by slug' })
  @ApiResponse({ status: 200 })
  @ApiResponse({ status: 404, description: 'Model not found' })
  findBySlug(@Param('slug') slug: string) {
    return this.modelsService.findBySlug(slug);
  }
}
