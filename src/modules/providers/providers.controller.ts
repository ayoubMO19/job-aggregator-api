import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ProvidersService } from './providers.service';

@ApiTags('Providers')
@Controller('providers')
export class ProvidersController {
  constructor(private readonly providersService: ProvidersService) {}

  @Get()
  @ApiOperation({ summary: 'List all providers with model counts' })
  @ApiResponse({ status: 200, description: 'List of providers' })
  findAll() {
    return this.providersService.findAll();
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get provider details by slug' })
  @ApiResponse({ status: 200 })
  @ApiResponse({ status: 404, description: 'Provider not found' })
  findBySlug(@Param('slug') slug: string) {
    return this.providersService.findBySlug(slug);
  }
}
