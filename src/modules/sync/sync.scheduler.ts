import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { SyncService } from './sync.service';

@Injectable()
export class SyncScheduler {
  private readonly logger = new Logger(SyncScheduler.name);

  constructor(private readonly syncService: SyncService) {}

  @Cron('0 */6 * * *')
  async handleCron() {
    this.logger.log('Starting scheduled sync...');
    try {
      await this.syncService.triggerSync();
      this.logger.log('Scheduled sync completed');
    } catch (error) {
      this.logger.error(`Scheduled sync failed: ${error}`);
    }
  }
}
