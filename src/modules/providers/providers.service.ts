import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CacheService } from '../cache/cache.service';

@Injectable()
export class ProvidersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
  ) {}

  async findAll() {
    return this.cache.getOrSet(
      'providers:list',
      () =>
        this.prisma.provider.findMany({
          include: { _count: { select: { models: true } } },
          orderBy: { name: 'asc' },
        }),
      3600,
    );
  }

  async findBySlug(slug: string) {
    const cacheKey = 'providers:detail:' + slug;

    return this.cache.getOrSet(
      cacheKey,
      async () => {
        const provider = await this.prisma.provider.findUnique({
          where: { slug },
          include: {
            models: {
              where: { isDeprecated: false },
              orderBy: { name: 'asc' },
            },
            _count: { select: { models: true } },
          },
        });

        if (!provider) {
          throw new NotFoundException('Provider not found');
        }

        return provider;
      },
      3600,
    );
  }
}
