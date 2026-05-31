import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CacheService } from '../cache/cache.service';
import { QueryModelsDto } from './dto/query-models.dto';

@Injectable()
export class ModelsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
  ) {}

  async findAll(query: QueryModelsDto) {
    const where: any = { isDeprecated: false };

    if (query.search) {
      where.OR = [
        { name: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    if (query.provider) {
      where.provider = { slug: query.provider };
    }

    if (query.isOpenSource !== undefined) {
      where.isOpenSource = query.isOpenSource;
    }

    if (query.isMultimodal !== undefined) {
      where.isMultimodal = query.isMultimodal;
    }

    if (query.minContext) {
      where.contextWindow = { gte: query.minContext };
    }

    if (query.maxPrice) {
      where.inputPricePer1M = { lte: query.maxPrice };
    }

    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const cacheKey = 'models:list:' + JSON.stringify(query);

    return this.cache.getOrSet(
      cacheKey,
      async () => {
        const [data, total] = await Promise.all([
          this.prisma.aIModel.findMany({
            where,
            include: {
              provider: { select: { slug: true, name: true, website: true } },
            },
            orderBy: { createdAt: 'desc' },
            skip: (page - 1) * limit,
            take: limit,
          }),
          this.prisma.aIModel.count({ where }),
        ]);

        const totalPages = Math.ceil(total / limit);

        return { data, total, page, limit, totalPages };
      },
      300,
    );
  }

  async findBySlug(slug: string) {
    const cacheKey = 'models:detail:' + slug;

    return this.cache.getOrSet(
      cacheKey,
      async () => {
        const model = await this.prisma.aIModel.findUnique({
          where: { slug },
          include: { provider: true },
        });

        if (!model) {
          throw new NotFoundException('Model not found');
        }

        return model;
      },
      600,
    );
  }
}
