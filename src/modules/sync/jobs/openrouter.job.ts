import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { PrismaService } from '../../prisma/prisma.service';
import { OpenRouterNormalizer } from '../normalizers/openrouter.normalizer';

@Injectable()
export class OpenRouterJob {
  private readonly logger = new Logger(OpenRouterJob.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
    private readonly normalizer: OpenRouterNormalizer,
  ) {}

  async run(): Promise<{ created: number; updated: number; skipped: number }> {
    let created = 0;
    let updated = 0;
    let skipped = 0;

    const apiKey = this.configService.get<string>('OPENROUTER_API_KEY');

    const response = await firstValueFrom(
      this.httpService.get('https://openrouter.ai/api/v1/models', {
        headers: {
          Authorization: 'Bearer ' + apiKey,
          'HTTP-Referer': 'https://github.com/ai-hub',
        },
      }),
    );

    const models: any[] = response.data.data;
    this.logger.log(`Fetched ${models.length} models from OpenRouter`);

    for (const raw of models) {
      try {
        const { modelData, providerSlug } = this.normalizer.normalize(raw);

        const provider = await this.prisma.provider.upsert({
          where: { slug: providerSlug },
          update: {},
          create: { slug: providerSlug, name: providerSlug },
        });

        const existing = await this.prisma.aIModel.findUnique({
          where: { slug: modelData.slug },
        });

        if (!existing) {
          await this.prisma.aIModel.create({
            data: {
              slug: modelData.slug,
              name: modelData.name,
              description: modelData.description,
              sourceApiId: modelData.sourceApiId,
              source: modelData.source,
              contextWindow: modelData.contextWindow,
              maxOutputTokens: modelData.maxOutputTokens,
              inputPricePer1M: modelData.inputPricePer1M,
              outputPricePer1M: modelData.outputPricePer1M,
              isMultimodal: modelData.isMultimodal,
              capabilities: modelData.capabilities,
              isOpenSource: modelData.isOpenSource,
              rawData: modelData.rawData,
              syncedAt: new Date(),
              providerId: provider.id,
            },
          });
          created++;
        } else {
          const hasChanged =
            existing.contextWindow !== modelData.contextWindow ||
            Number(existing.inputPricePer1M) !== modelData.inputPricePer1M ||
            Number(existing.outputPricePer1M) !== modelData.outputPricePer1M;

          if (hasChanged) {
            await this.prisma.aIModel.update({
              where: { slug: modelData.slug },
              data: {
                name: modelData.name,
                description: modelData.description,
                contextWindow: modelData.contextWindow,
                maxOutputTokens: modelData.maxOutputTokens,
                inputPricePer1M: modelData.inputPricePer1M,
                outputPricePer1M: modelData.outputPricePer1M,
                isMultimodal: modelData.isMultimodal,
                capabilities: modelData.capabilities,
                rawData: modelData.rawData,
                syncedAt: new Date(),
              },
            });
            updated++;
          } else {
            skipped++;
          }
        }
      } catch (error) {
        this.logger.error(`Error processing model ${raw.id}: ${error}`);
      }
    }

    this.logger.log(`Sync complete: ${created} created, ${updated} updated, ${skipped} skipped`);
    return { created, updated, skipped };
  }
}
