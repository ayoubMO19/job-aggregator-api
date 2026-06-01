import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { WatchlistService } from './watchlist.service';

@ApiTags('Watchlist')
@ApiBearerAuth('JWT')
@UseGuards(JwtAuthGuard)
@Controller('watchlist')
export class WatchlistController {
  constructor(private readonly watchlistService: WatchlistService) {}

  @Get()
  @ApiOperation({ summary: 'Get my watchlist' })
  @ApiResponse({ status: 200, description: 'List of watchlist items' })
  getMyWatchlist(@CurrentUser() user: { id: string }) {
    return this.watchlistService.getMyWatchlist(user.id);
  }

  @Post(':modelId')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add model to watchlist' })
  @ApiResponse({ status: 201, description: 'Model added to watchlist' })
  @ApiResponse({ status: 404, description: 'Model not found' })
  @ApiResponse({ status: 409, description: 'Already in watchlist' })
  add(
    @CurrentUser() user: { id: string },
    @Param('modelId') modelId: string,
  ) {
    return this.watchlistService.add(user.id, modelId);
  }

  @Delete(':modelId')
  @ApiOperation({ summary: 'Remove model from watchlist' })
  @ApiResponse({ status: 200, description: 'Model removed from watchlist' })
  @ApiResponse({ status: 404, description: 'Not in watchlist' })
  remove(
    @CurrentUser() user: { id: string },
    @Param('modelId') modelId: string,
  ) {
    return this.watchlistService.remove(user.id, modelId);
  }
}
