import { BATCH1_COMMERCIAL_TOPICS } from './l2/batch1-commercial';
import { BATCH2_TOOLS_SERVICES_TOPICS } from './l2/batch2-tools-services';
import { BATCH3_TECH_RISK_TOPICS } from './l2/batch3-tech-risk';
import type { SecondaryTopicMeta } from './l2/types';

export const ALL_SECONDARY_TOPICS: SecondaryTopicMeta[] = [
  ...BATCH1_COMMERCIAL_TOPICS,
  ...BATCH2_TOOLS_SERVICES_TOPICS,
  ...BATCH3_TECH_RISK_TOPICS,
];

const topicMap = new Map<string, SecondaryTopicMeta>(
  ALL_SECONDARY_TOPICS.map((t) => [t.url, t])
);

export function getSecondaryTopicByPath(pathname: string): SecondaryTopicMeta | undefined {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return topicMap.get(normalized);
}
