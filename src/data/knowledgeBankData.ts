import {
  KNOWLEDGE_CATEGORIES,
  ACCOUNTING_TOOLS_DIRECTORY,
  KnowledgeCategoryId,
  KnowledgeTopic,
} from './knowledgeBankTypes';
import { CORE_KNOWLEDGE_TOPICS } from './knowledgeTopicsCore';
import { SPECIALIZED_KNOWLEDGE_TOPICS } from './knowledgeTopicsSpecialized';
import { FINANCIAL_DEEP_TOPICS } from './knowledgeTopicsFinancialDeep';
import { INVENTORY_DEEP_TOPICS } from './knowledgeTopicsInventory';
import { COST_DEEP_TOPICS } from './knowledgeTopicsCostDeep';

export * from './knowledgeBankTypes';

export const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  ...CORE_KNOWLEDGE_TOPICS,
  ...SPECIALIZED_KNOWLEDGE_TOPICS,
  ...FINANCIAL_DEEP_TOPICS,
  ...INVENTORY_DEEP_TOPICS,
  ...COST_DEEP_TOPICS,
];

export function getKnowledgeTopicById(id: string): KnowledgeTopic | undefined {
  return KNOWLEDGE_TOPICS.find((t) => t.id === id);
}

export function getCategoryById(id: KnowledgeCategoryId) {
  return KNOWLEDGE_CATEGORIES.find((c) => c.id === id);
}

export function getTopicsByCategory(categoryId: KnowledgeCategoryId): KnowledgeTopic[] {
  return KNOWLEDGE_TOPICS.filter((t) => t.categoryId === categoryId);
}

export function getMostReadTopics(limit = 6): KnowledgeTopic[] {
  return [...KNOWLEDGE_TOPICS]
    .sort((a, b) => a.popularityRank - b.popularityRank)
    .slice(0, limit);
}

export function getLatestTopics(limit = 6): KnowledgeTopic[] {
  return [...KNOWLEDGE_TOPICS]
    .sort((a, b) => {
      if (Boolean(b.isRecent) !== Boolean(a.isRecent)) {
        return Number(Boolean(b.isRecent)) - Number(Boolean(a.isRecent));
      }
      return b.updatedAt.localeCompare(a.updatedAt);
    })
    .slice(0, limit);
}

export function getRelatedTopics(topic: KnowledgeTopic, limit = 4): KnowledgeTopic[] {
  const direct = topic.relatedTopicIds
    .map((id) => getKnowledgeTopicById(id))
    .filter((t): t is KnowledgeTopic => Boolean(t));
  if (direct.length >= limit) return direct.slice(0, limit);
  const sameCategory = KNOWLEDGE_TOPICS.filter(
    (t) => t.categoryId === topic.categoryId && t.id !== topic.id && !direct.some((d) => d.id === t.id)
  );
  return [...direct, ...sameCategory].slice(0, limit);
}

function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[ًٌٍَُِّْٰـ]/g, '');
}

export function searchKnowledgeTopics(
  query: string,
  categoryFilter: KnowledgeCategoryId | 'all' = 'all'
): KnowledgeTopic[] {
  const q = normalizeSearchText(query);

  return KNOWLEDGE_TOPICS.filter((topic) => {
    if (categoryFilter !== 'all' && topic.categoryId !== categoryFilter) {
      return false;
    }
    if (!q) return true;

    const category = getCategoryById(topic.categoryId);
    const haystack = [
      topic.titleAr,
      topic.titleEn,
      topic.summaryAr,
      topic.summaryEn,
      topic.definitionAr,
      topic.definitionEn,
      category?.titleAr ?? '',
      category?.titleEn ?? '',
      ...topic.keywords,
      ...topic.journalEntries.flatMap((entry) => [
        entry.titleAr,
        entry.titleEn,
        ...entry.lines.flatMap((l) => [l.accountAr, l.accountEn]),
      ]),
    ]
      .map(normalizeSearchText)
      .join(' ');

    return q.split(/\s+/).every((token) => haystack.includes(token));
  });
}

export { KNOWLEDGE_CATEGORIES, ACCOUNTING_TOOLS_DIRECTORY };
