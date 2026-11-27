export type L2ModuleKind =
  | 'brand_matrix'
  | 'client_matrix'
  | 'diagnostic_flow'
  | 'risk_checklist'
  | 'network_lab'
  | 'compare_matrix';

export type BrandFilterPreset =
  | 'ranking'
  | 'reliable'
  | 'stable'
  | 'easy_to_use'
  | 'beginner'
  | 'veteran'
  | 'value'
  | 'multi_device'
  | 'backup'
  | 'after_sales'
  | 'client_usability'
  | 'cheap'
  | 'one_yuan'
  | 'monthly'
  | 'annual'
  | 'unlimited_time'
  | 'value_plans'
  | 'high_traffic'
  | 'coupons'
  | 'plan_comparison'
  | 'refund_rules'
  | 'chatgpt'
  | 'claude'
  | 'gemini'
  | 'netflix'
  | 'streaming'
  | 'iepl'
  | 'iplc'
  | 'bgp'
  | 'hk_nodes'
  | 'us_nodes'
  | 'alternatives'
  | 'all_flagship';

export type ClientFilterPreset =
  | 'all'
  | 'windows'
  | 'android'
  | 'ios'
  | 'macos'
  | 'linux'
  | 'openwrt'
  | 'cores'
  | 'clash_family'
  | 'singbox_xray';

export interface DiagnosticStage {
  stage: string;
  action: string;
  commandOrCheck: string;
  expectedPass: string;
}

export interface L3ArticleSpec {
  title: string;
  keyword: string;
  intent: '排障实操' | '教程配置' | '对比评测' | '参数解析' | '选型决策';
  status: 'published' | 'planned';
  href?: string;
}

export interface L3ClusterGroup {
  clusterTitle: string;
  audienceOrAngle: string;
  articles: L3ArticleSpec[];
}

export interface SecondaryTopicMeta {
  url: string;
  pillarId:
    | 'recommend'
    | 'pricing'
    | 'brands'
    | 'vpn'
    | 'clients'
    | 'services'
    | 'network'
    | 'guides'
    | 'troubleshooting'
    | 'risk';
  pillarLabel: string;
  pillarHref: string;
  specId: string;
  topicName: string;
  primaryKeyword: string;
  longTailKeywords: string[];
  searchIntent: string;
  mergedSpecIds?: string[];
  moduleKind: L2ModuleKind;
  brandPreset?: BrandFilterPreset;
  clientPreset?: ClientFilterPreset;
  diagnosticFlow?: DiagnosticStage[];
  riskMode?: 'runaway' | 'pitfalls' | 'shutdown' | 'alternatives' | 'annual' | 'free' | 'download' | 'leak' | 'refund';
  ctaStyle?: {
    label: string;
    href: string;
    note: string;
  };
  clusters: L3ClusterGroup[];
  siblingLinks: { label: string; href: string; reason: string }[];
}
