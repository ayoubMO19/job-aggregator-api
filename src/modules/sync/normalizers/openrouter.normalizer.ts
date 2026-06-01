import { Injectable } from '@nestjs/common';

interface NormalizedModel {
  slug: string;
  name: string;
  description: string | null;
  sourceApiId: string;
  source: 'OPENROUTER';
  contextWindow: number | null;
  maxOutputTokens: number | null;
  inputPricePer1M: number;
  outputPricePer1M: number;
  isMultimodal: boolean;
  capabilities: string[];
  isOpenSource: boolean;
  rawData: any;
}

@Injectable()
export class OpenRouterNormalizer {
  normalize(raw: any): { modelData: NormalizedModel; providerSlug: string } {
    const pricing = raw.pricing || {};
    const inputPricePer1M = Math.min(
      parseFloat(pricing.prompt || '0') * 1_000_000,
      9999.99
    );
    const outputPricePer1M = Math.min(
      parseFloat(pricing.completion || '0') * 1_000_000,
      9999.99
    );
    const modality = raw.architecture?.modality || '';
    const capabilities = ['chat'];
    if (modality.includes('image')) {
      capabilities.push('vision');
    }

    const isMultimodal =
      raw.architecture?.input_modalities?.includes('image') || false;

    const providerSlug = raw.id.split('/')[0].toLowerCase();

    const modelData: NormalizedModel = {
      slug: raw.id.replace('/', '--'),
      name: raw.name,
      description: raw.description || null,
      sourceApiId: raw.id,
      source: 'OPENROUTER',
      contextWindow: raw.context_length || null,
      maxOutputTokens: raw.top_provider?.max_completion_tokens || null,
      inputPricePer1M,
      outputPricePer1M,
      isMultimodal,
      capabilities,
      isOpenSource: false,
      rawData: raw,
    };

    return { modelData, providerSlug };
  }
}
