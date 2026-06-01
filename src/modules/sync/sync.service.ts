import { Injectable } from '@nestjs/common';
import { OpenRouterJob } from './jobs/openrouter.job';
import { CacheService } from '../cache/cache.service';

@Injectable()
export class SyncService {
  private lastSync: any = null;

  constructor(
    private readonly openRouterJob: OpenRouterJob,
    private readonly cache: CacheService,
  ) {}

  async triggerSync() {
    const startedAt = new Date();

    const result = await this.openRouterJob.run();

    await Promise.all([
      this.cache.del('rankings:cheapest'),
      this.cache.del('rankings:largest-context'),
      this.cache.del('rankings:fastest'),
      this.cache.del('rankings:open-source'),
      this.cache.del('rankings:multimodal'),
    ]);

    this.lastSync = {
      startedAt,
      completedAt: new Date(),
      result,
      status: 'success',
    };

    return this.lastSync;
  }

  getStatus() {
    if (!this.lastSync) {
      return { status: 'never_synced', message: 'No sync has been run yet' };
    }
    return this.lastSync;
  }
}
