import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RankingsService } from './rankings.service';

@ApiTags('Rankings')
@Controller('rankings')
export class RankingsController {
  constructor(private readonly rankingsService: RankingsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all rankings combined' })
  @ApiResponse({ status: 200, description: 'All rankings' })
  getAll() {
    return this.rankingsService.getAll();
  }

  @Get('cheapest')
  @ApiOperation({ summary: 'Top 10 cheapest models by input price' })
  @ApiResponse({ status: 200, description: 'Cheapest models ranking' })
  getCheapest() {
    return this.rankingsService.getCheapest();
  }

  @Get('largest-context')
  @ApiOperation({ summary: 'Top 10 models with largest context window' })
  @ApiResponse({ status: 200, description: 'Largest context window ranking' })
  getLargestContext() {
    return this.rankingsService.getLargestContext();
  }

  @Get('fastest')
  @ApiOperation({ summary: 'Top 10 fastest models by tokens per second' })
  @ApiResponse({ status: 200, description: 'Fastest models ranking' })
  getFastest() {
    return this.rankingsService.getFastest();
  }

  @Get('open-source')
  @ApiOperation({ summary: 'Top 10 open source models by context window' })
  @ApiResponse({ status: 200, description: 'Open source models ranking' })
  getOpenSource() {
    return this.rankingsService.getOpenSource();
  }

  @Get('multimodal')
  @ApiOperation({ summary: 'Top 10 multimodal models by price' })
  @ApiResponse({ status: 200, description: 'Multimodal models ranking' })
  getMultimodal() {
    return this.rankingsService.getMultimodal();
  }
}
