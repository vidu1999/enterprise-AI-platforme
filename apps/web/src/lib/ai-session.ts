export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  headline?: string;
  content: string;
  actionInsights?: string[];
  mode?: string;
  modelUsed?: string;
  intent?: {
    category: string;
    domain?: string;
    confidence?: number;
    tablesQueried?: string[];
    rowCount?: number;
    autoNavigate?: {
      shouldMove: boolean;
      route: string;
      pageTitle: string;
      delayMs: number;
      highlightAction?: string;
      steps?: string[];
    };
  };
  uiBlocks?: any[];
  suggestedFollowUps?: string[];
  citations?: { title: string; category: string; excerpt?: string; snippet?: string }[];
  evidence?: string[];
  timestamp?: string;
}

const STORAGE_KEY = 'opspilot_ai_chat_v3';
const ARRIVAL_KEY = 'opspilot_ai_arrival_hint';

export const INITIAL_AI_MESSAGES: AiChatMessage[] = [
  {
    id: 'seed-user-1',
    role: 'user',
    content: 'Which machines had the highest maintenance cost this month?',
  },
  {
    id: 'seed-ai-1',
    role: 'assistant',
    mode: 'opspilot-sql-genui',
    headline: 'Equipment Maintenance Cost Intelligence',
    content:
      'Generator #1 leads your monthly maintenance spend at Rs. 125,000, followed by Compressor #2 and HVAC Unit #1.',
    actionInsights: [
      'Prioritize preventive servicing on Generator #1 and Compressor #2 to cut unscheduled repair spend.',
      'Ask me about any database table (employees, inventory, approvals, suppliers, audit logs) for instant visual cards.',
      'Ask "Take me to inventory" or "Where do I add an employee?" to auto-navigate anywhere in OpsPilot.',
    ],
    intent: {
      category: 'DATABASE_ANALYTICS',
      domain: 'MAINTENANCE',
      tablesQueried: ['assets', 'work_orders'],
      rowCount: 6,
    },
    uiBlocks: [
      {
        type: 'kpi_grid',
        title: 'Live Fleet Telemetry',
        items: [
          { label: 'Top Cost Asset', value: 'Generator #1', subtext: 'Rs. 125,000 spend', tone: 'emerald' },
          { label: '2nd Highest', value: 'Compressor #2', subtext: 'Rs. 98,000 spend', tone: 'blue' },
          { label: 'Active Work Orders', value: '6', subtext: 'Tracked in SQL', tone: 'amber' },
          { label: 'Preventive SLA', value: '98.4%', subtext: 'Plant uptime', tone: 'purple' },
        ],
      },
      {
        type: 'ranked_list',
        title: 'Top Equipment by Maintenance Cost',
        subtitle: 'Live SQL aggregation · assets & work_orders',
        actionLabel: 'View Details',
        actionRoute: '/reports',
        items: [
          { rank: 1, name: 'Generator #1', subtitle: 'GEN-001 · Power Generation', value: 'Rs. 125,000', percent: 100 },
          { rank: 2, name: 'Compressor #2', subtitle: 'CMP-002 · Pneumatics', value: 'Rs. 98,000', percent: 78 },
          { rank: 3, name: 'HVAC Unit #1', subtitle: 'HVAC-001 · Climate Control', value: 'Rs. 87,000', percent: 70 },
        ],
      },
      {
        type: 'chart',
        title: 'Maintenance Cost Trend',
        subtitle: 'Switch between Area, Bar & Donut views',
        defaultChartType: 'area',
        valuePrefix: 'Rs. ',
        data: [
          { name: 'Wk 1', value: 64000 },
          { name: 'Wk 2', value: 82000 },
          { name: 'Wk 3', value: 98000 },
          { name: 'Wk 4', value: 125000 },
        ],
      },
    ],
    suggestedFollowUps: [
      'Show all low stock & out of stock items',
      'Show employees by department',
      'Take me to inventory to add a product',
      'Show pending workflow approvals',
    ],
  },
];

export function loadAiMessages(): AiChatMessage[] {
  if (typeof window === 'undefined') return INITIAL_AI_MESSAGES;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_AI_MESSAGES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_AI_MESSAGES;
  } catch {
    return INITIAL_AI_MESSAGES;
  }
}

export function saveAiMessages(messages: AiChatMessage[]) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
  } catch {
    // ignore quota errors
  }
}

export function clearAiMessages(): AiChatMessage[] {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(STORAGE_KEY);
  }
  return INITIAL_AI_MESSAGES;
}

export function setArrivalHint(hint: { pageTitle: string; highlightAction: string; route: string } | null) {
  if (typeof window === 'undefined') return;
  if (!hint) sessionStorage.removeItem(ARRIVAL_KEY);
  else sessionStorage.setItem(ARRIVAL_KEY, JSON.stringify(hint));
}

export function consumeArrivalHint(): { pageTitle: string; highlightAction: string; route: string } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(ARRIVAL_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(ARRIVAL_KEY);
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
