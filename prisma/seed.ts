import { PrismaClient, DataSource } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.watchlist.deleteMany();
  await prisma.aIModel.deleteMany();
  await prisma.provider.deleteMany();

  const providers = [
    { slug: 'openai', name: 'OpenAI', website: 'https://openai.com' },
    { slug: 'anthropic', name: 'Anthropic', website: 'https://anthropic.com' },
    { slug: 'google', name: 'Google', website: 'https://ai.google.dev' },
    { slug: 'meta', name: 'Meta', website: 'https://ai.meta.com' },
    { slug: 'mistral', name: 'Mistral AI', website: 'https://mistral.ai' },
    { slug: 'microsoft', name: 'Microsoft', website: 'https://azure.microsoft.com/products/cognitive-services' },
    { slug: 'cohere', name: 'Cohere', website: 'https://cohere.com' },
    { slug: 'deepseek', name: 'DeepSeek', website: 'https://deepseek.com' },
  ];

  for (const p of providers) {
    await prisma.provider.create({ data: p });
  }

  const openai = await prisma.provider.findUnique({ where: { slug: 'openai' } });
  const anthropic = await prisma.provider.findUnique({ where: { slug: 'anthropic' } });
  const google = await prisma.provider.findUnique({ where: { slug: 'google' } });
  const meta = await prisma.provider.findUnique({ where: { slug: 'meta' } });
  const mistral = await prisma.provider.findUnique({ where: { slug: 'mistral' } });
  const microsoft = await prisma.provider.findUnique({ where: { slug: 'microsoft' } });
  const cohere = await prisma.provider.findUnique({ where: { slug: 'cohere' } });
  const deepseek = await prisma.provider.findUnique({ where: { slug: 'deepseek' } });

  const models = [
    {
      slug: 'gpt-4o',
      name: 'GPT-4o',
      providerId: openai?.id,
      inputPricePer1M: 2.50,
      outputPricePer1M: 10.00,
      contextWindow: 128000,
      isMultimodal: true,
      isFeatured: true,
      capabilities: ['chat', 'vision', 'tools', 'reasoning'],
      source: DataSource.MANUAL,
      sourceApiId: 'gpt-4o',
    },
    {
      slug: 'gpt-4o-mini',
      name: 'GPT-4o Mini',
      providerId: openai?.id,
      inputPricePer1M: 0.15,
      outputPricePer1M: 0.60,
      contextWindow: 128000,
      isMultimodal: true,
      capabilities: ['chat', 'vision', 'tools'],
      source: DataSource.MANUAL,
      sourceApiId: 'gpt-4o-mini',
    },
    {
      slug: 'o3',
      name: 'O3',
      providerId: openai?.id,
      inputPricePer1M: 10.00,
      outputPricePer1M: 40.00,
      contextWindow: 200000,
      isFeatured: true,
      capabilities: ['chat', 'reasoning', 'coding'],
      source: DataSource.MANUAL,
      sourceApiId: 'o3',
    },
    {
      slug: 'claude-3-5-sonnet',
      name: 'Claude 3.5 Sonnet',
      providerId: anthropic?.id,
      inputPricePer1M: 3.00,
      outputPricePer1M: 15.00,
      contextWindow: 200000,
      isMultimodal: true,
      isFeatured: true,
      capabilities: ['chat', 'vision', 'tools', 'coding', 'reasoning'],
      source: DataSource.MANUAL,
      sourceApiId: 'claude-3-5-sonnet',
    },
    {
      slug: 'claude-3-5-haiku',
      name: 'Claude 3.5 Haiku',
      providerId: anthropic?.id,
      inputPricePer1M: 0.80,
      outputPricePer1M: 4.00,
      contextWindow: 200000,
      isMultimodal: true,
      capabilities: ['chat', 'vision', 'tools'],
      source: DataSource.MANUAL,
      sourceApiId: 'claude-3-5-haiku',
    },
    {
      slug: 'gemini-2-0-flash',
      name: 'Gemini 2.0 Flash',
      providerId: google?.id,
      inputPricePer1M: 0.10,
      outputPricePer1M: 0.40,
      contextWindow: 1048576,
      isMultimodal: true,
      isFeatured: true,
      capabilities: ['chat', 'vision', 'tools', 'reasoning'],
      source: DataSource.MANUAL,
      sourceApiId: 'gemini-2-0-flash',
    },
    {
      slug: 'gemini-2-5-pro',
      name: 'Gemini 2.5 Pro',
      providerId: google?.id,
      inputPricePer1M: 1.25,
      outputPricePer1M: 10.00,
      contextWindow: 2097152,
      isMultimodal: true,
      capabilities: ['chat', 'vision', 'tools', 'coding', 'reasoning'],
      source: DataSource.MANUAL,
      sourceApiId: 'gemini-2-5-pro',
    },
    {
      slug: 'llama-3-3-70b',
      name: 'Llama 3.3 70B',
      providerId: meta?.id,
      inputPricePer1M: 0.23,
      outputPricePer1M: 0.40,
      contextWindow: 128000,
      isOpenSource: true,
      capabilities: ['chat', 'tools', 'coding'],
      source: DataSource.MANUAL,
      sourceApiId: 'llama-3-3-70b',
    },
    {
      slug: 'llama-3-1-405b',
      name: 'Llama 3.1 405B',
      providerId: meta?.id,
      inputPricePer1M: 1.79,
      outputPricePer1M: 1.79,
      contextWindow: 128000,
      isOpenSource: true,
      isFeatured: true,
      capabilities: ['chat', 'tools', 'coding', 'reasoning'],
      source: DataSource.MANUAL,
      sourceApiId: 'llama-3-1-405b',
    },
    {
      slug: 'mistral-large-2',
      name: 'Mistral Large 2',
      providerId: mistral?.id,
      inputPricePer1M: 2.00,
      outputPricePer1M: 6.00,
      contextWindow: 131072,
      capabilities: ['chat', 'tools', 'coding'],
      source: DataSource.MANUAL,
      sourceApiId: 'mistral-large-2',
    },
    {
      slug: 'mistral-small-3',
      name: 'Mistral Small 3',
      providerId: mistral?.id,
      inputPricePer1M: 0.10,
      outputPricePer1M: 0.30,
      contextWindow: 32768,
      isOpenSource: true,
      capabilities: ['chat', 'tools'],
      source: DataSource.MANUAL,
      sourceApiId: 'mistral-small-3',
    },
    {
      slug: 'phi-4',
      name: 'Phi-4',
      providerId: microsoft?.id,
      inputPricePer1M: 0.07,
      outputPricePer1M: 0.14,
      contextWindow: 16384,
      isOpenSource: true,
      capabilities: ['chat', 'coding', 'reasoning'],
      source: DataSource.MANUAL,
      sourceApiId: 'phi-4',
    },
    {
      slug: 'command-r-plus',
      name: 'Command R+',
      providerId: cohere?.id,
      inputPricePer1M: 2.50,
      outputPricePer1M: 10.00,
      contextWindow: 128000,
      capabilities: ['chat', 'tools', 'reasoning'],
      source: DataSource.MANUAL,
      sourceApiId: 'command-r-plus',
    },
    {
      slug: 'deepseek-v3',
      name: 'DeepSeek V3',
      providerId: deepseek?.id,
      inputPricePer1M: 0.27,
      outputPricePer1M: 1.10,
      contextWindow: 163840,
      isOpenSource: true,
      isFeatured: true,
      capabilities: ['chat', 'coding', 'reasoning'],
      source: DataSource.MANUAL,
      sourceApiId: 'deepseek-v3',
    },
    {
      slug: 'deepseek-r1',
      name: 'DeepSeek R1',
      providerId: deepseek?.id,
      inputPricePer1M: 0.55,
      outputPricePer1M: 2.19,
      contextWindow: 163840,
      isOpenSource: true,
      capabilities: ['chat', 'coding', 'reasoning'],
      source: DataSource.MANUAL,
      sourceApiId: 'deepseek-r1',
    },
    {
      slug: 'deepseek-r1-zero',
      name: 'DeepSeek R1 Zero',
      providerId: deepseek?.id,
      inputPricePer1M: 0.55,
      outputPricePer1M: 2.19,
      contextWindow: 163840,
      isOpenSource: true,
      capabilities: ['reasoning', 'coding'],
      source: DataSource.MANUAL,
      sourceApiId: 'deepseek-r1-zero',
    },
  ];

  for (const m of models) {
    await prisma.aIModel.create({ data: m as any });
  }

  const providerCount = await prisma.provider.count();
  const modelCount = await prisma.aIModel.count();
  console.log(`Seeded ${providerCount} providers and ${modelCount} models`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
