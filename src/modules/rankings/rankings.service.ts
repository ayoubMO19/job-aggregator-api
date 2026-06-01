import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CacheService } from '../cache/cache.service';

@Injectable()
export class RankingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
  ) {}

  async getCheapest() {
    return this.cache.getOrSet(
      'rankings:cheapest',
      async () => {
        const models = await this.prisma.aIModel.findMany({
          where: { isDeprecated: false, inputPricePer1M: { not: null } },
          orderBy: { inputPricePer1M: 'asc' },
          take: 10,
          include: { provider: { select: { slug: true, name: true } } },
        });

        return { ranking: 'cheapest', total: models.length, models };
      },
      900,
    );
  }

  async getLargestContext() {
    return this.cache.getOrSet(
      'rankings:largest-context',
      async () => {
        const models = await this.prisma.aIModel.findMany({
          where: { isDeprecated: false, contextWindow: { not: null } },
          orderBy: { contextWindow: 'desc' },
          take: 10,
          include: { provider: { select: { slug: true, name: true } } },
        });

        return { ranking: 'largest-context', total: models.length, models };
      },
      900,
    );
  }

  async getFastest() {
    return this.cache.getOrSet(
      'rankings:fastest',
      async () => {
        const models = await this.prisma.aIModel.findMany({
          where: { isDeprecated: false, speedTokensPerSec: { not: null } },
          orderBy: { speedTokensPerSec: 'desc' },
          take: 10,
          include: { provider: { select: { slug: true, name: true } } },
        });

        return { ranking: 'fastest', total: models.length, models };
      },
      900,
    );
  }

  async getOpenSource() {
    return this.cache.getOrSet(
      'rankings:open-source',
      async () => {
        const models = await this.prisma.aIModel.findMany({
          where: { isDeprecated: false, isOpenSource: true },
          orderBy: { contextWindow: 'desc' },
          take: 10,
          include: { provider: { select: { slug: true, name: true } } },
        });

        return { ranking: 'open-source', total: models.length, models };
      },
      900,
    );
  }

  async getMultimodal() {
    return this.cache.getOrSet(
      'rankings:multimodal',
      async () => {
        const models = await this.prisma.aIModel.findMany({
          where: { isDeprecated: false, isMultimodal: true },
          orderBy: { inputPricePer1M: 'asc' },
          take: 10,
          include: { provider: { select: { slug: true, name: true } } },
        });

        return { ranking: 'multimodal', total: models.length, models };
      },
      900,
    );
  }

  async getAll() {
    const [cheapest, largestContext, openSource, multimodal] =
      await Promise.all([
        this.getCheapest(),
        this.getLargestContext(),
        this.getOpenSource(),
        this.getMultimodal(),
      ]);

    return { cheapest, largestContext, openSource, multimodal };
  }
}
