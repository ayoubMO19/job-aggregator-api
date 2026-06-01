import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WatchlistService {
  constructor(private readonly prisma: PrismaService) {}

  async getMyWatchlist(userId: string) {
    return this.prisma.watchlist.findMany({
      where: { userId },
      include: {
        model: {
          include: { provider: { select: { slug: true, name: true } } },
        },
      },
      orderBy: { addedAt: 'desc' },
    });
  }

  async add(userId: string, modelId: string) {
    const model = await this.prisma.aIModel.findUnique({
      where: { id: modelId },
    });

    if (!model) {
      throw new NotFoundException('Model not found');
    }

    const existing = await this.prisma.watchlist.findUnique({
      where: { userId_modelId: { userId, modelId } },
    });

    if (existing) {
      throw new ConflictException('Model already in watchlist');
    }

    await this.prisma.watchlist.create({
      data: { userId, modelId },
    });

    return { message: 'Model added to watchlist', modelId };
  }

  async remove(userId: string, modelId: string) {
    const entry = await this.prisma.watchlist.findUnique({
      where: { userId_modelId: { userId, modelId } },
    });

    if (!entry) {
      throw new NotFoundException('Model not found in watchlist');
    }

    await this.prisma.watchlist.delete({
      where: { userId_modelId: { userId, modelId } },
    });

    return { message: 'Model removed from watchlist', modelId };
  }
}
