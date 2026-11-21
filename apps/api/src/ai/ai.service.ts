import { Injectable, Logger } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

const ROLE_RANK: Record<string, number> = {
  VIEWER: 1,
  EMPLOYEE: 2,
  MANAGER: 3,
  COMPANY_ADMIN: 4,
  SUPER_ADMIN: 5,
};

export interface WebsiteFeatureDef {
  route: string;
  title: string;
  badge: string;
  description: string;
  keywords: string[];
  actionPhrases: string[];
  highlightAction: string;
  steps: string[];
  relatedRoutes: { label: string; route: string }[];
}

export const WEBSITE_FEATURES: WebsiteFeatureDef[] = [
  {
    route: '/dashboard',
    title: 'Dashboard Overview',
    badge: 'Executive Overview',
    description:
      'Real-time executive KPIs, Business Performance trend, Department Overview donut chart, Equipment Spend bar chart, and Recent Activities feed.',
    keywords: ['dashboard', 'home', 'overview', 'main', 'executive', 'summary'],
    actionPhrases: ['main page', 'home screen', 'dashboard page', 'back home'],
    highlightAction: 'Use the "Last 30 Days" selector at top-right or inspect Business Performance & Department charts.',
    steps: [
      'Review the 4 live KPI cards (Employees, Inventory, Pending Work Orders, Monthly Purchases).',
      'Compare This Month vs Last Month on the Business Performance area chart.',
      'Check Recent Activities at bottom-right for real-time operational events.',
    ],
    relatedRoutes: [
      { label: 'Reports & Analytics', route: '/reports' },
      { label: 'Notifications', route: '/notifications' },
    ],
  },
  {
    route: '/employees',
    title: 'Employee Management',
    badge: 'HR & Access',
    description:
      'Manage staff directory, add employees, filter by department or status, edit RBAC roles, and suspend or reactivate accounts.',
    keywords: ['employee', 'employees', 'staff', 'personnel', 'hr', 'roster', 'users', 'worker', 'workers'],
    actionPhrases: [
      'add employee',
      'create employee',
      'new employee',
      'add user',
      'add staff',
      'hire',
      'change role',
      'suspend user',
      'edit employee',
    ],
    highlightAction: 'Click "+ Add Employee" at top-right to onboard staff, or click the blue Pencil icon to edit RBAC roles.',
    steps: [
      'Click "+ Add Employee" in the top-right corner to create a new staff account.',
      'Use the Search box, Department filter, and Status dropdown to narrow the roster.',
      'Click the blue Edit button on any row to change RBAC role (Admin, Manager, Employee, Viewer).',
    ],
    relatedRoutes: [
      { label: 'Departments', route: '/departments' },
      { label: 'RBAC Roles Matrix', route: '/settings' },
    ],
  },
  {
    route: '/departments',
    title: 'Departments',
    badge: 'Organization',
    description:
      'View and create organizational departments and cost centers (IT, Operations, HR, Finance, Maintenance) with live staff counts.',
    keywords: ['department', 'departments', 'teams', 'division', 'divisions'],
    actionPhrases: ['add department', 'create department', 'new department', 'cost center'],
    highlightAction: 'Click "+ Add Department" in the top-right corner to create a new organizational unit.',
    steps: [
      'Inspect live employee counts assigned to each department.',
      'Click "+ Add Department" to register a new team or cost center.',
      'Assign employees to departments inside Employee Management.',
    ],
    relatedRoutes: [{ label: 'Employee Management', route: '/employees' }],
  },
  {
    route: '/inventory',
    title: 'Inventory Management',
    badge: 'Supply Chain',
    description:
      'Multi-warehouse SKU catalog, sparkline KPIs (Total Items, Low Stock, Out of Stock, Total Value), CSV export, and atomic stock ledger adjustments.',
    keywords: ['inventory', 'stock', 'product', 'products', 'sku', 'warehouse', 'items', 'restock', 'catalog'],
    actionPhrases: [
      'add product',
      'new product',
      'create product',
      'add item',
      'export inventory',
      'export csv',
      'adjust stock',
      'add stock',
      'issue stock',
    ],
    highlightAction: 'Click "+ Add Product" to add SKUs, "Export" for CSV download, or the blue Pencil icon to adjust stock.',
    steps: [
      'Check the 4 sparkline KPI cards at the top for Low Stock and Out of Stock alerts.',
      'Click "+ Add Product" to register a new SKU or "Export" to download a CSV spreadsheet.',
      'Click the blue Edit icon on any product row to commit a stock restock (+) or consumption (-).',
    ],
    relatedRoutes: [
      { label: 'Purchase Orders', route: '/purchase-orders' },
      { label: 'Suppliers', route: '/suppliers' },
    ],
  },
  {
    route: '/maintenance',
    title: 'Maintenance & Work Orders',
    badge: 'Field Operations',
    description:
      'Dispatch preventive and corrective work orders, monitor Open/In Progress/Completed/Overdue SLAs, and transition order status.',
    keywords: ['maintenance', 'workorder', 'repair', 'repairs', 'breakdown', 'service', 'technician'],
    actionPhrases: [
      'work order',
      'work orders',
      'create work order',
      'new work order',
      'new order',
      'dispatch technician',
      'complete work order',
    ],
    highlightAction: 'Click "+ Create Work Order" at top-right or switch tabs (All, Open, In Progress, Completed, Overdue).',
    steps: [
      'Filter work orders instantaneously using the Open, In Progress, Completed, and Overdue tabs.',
      'Click "+ Create Work Order" to dispatch a technician (URGENT orders auto-trigger Workflow Approval).',
      'Use the inline Status dropdown on any row to mark an order IN_PROGRESS or COMPLETED.',
    ],
    relatedRoutes: [
      { label: 'Machines & Equipment', route: '/assets' },
      { label: 'Workflow Approvals', route: '/approvals' },
    ],
  },
  {
    route: '/assets',
    title: 'Machines & Equipment Assets',
    badge: 'Industrial Assets',
    description:
      'Physical registry of generators, compressors, HVAC units, conveyors, and CNC mills with cumulative maintenance spend and service dates.',
    keywords: ['asset', 'assets', 'machine', 'machines', 'equipment', 'generator', 'compressor', 'hvac', 'cnc', 'conveyor'],
    actionPhrases: ['register equipment', 'add asset', 'add machine', 'new machine', 'equipment registry'],
    highlightAction: 'Click "+ Register Equipment" at top-right to add a machine to preventive maintenance tracking.',
    steps: [
      'Review operational health status and cumulative LKR maintenance spend per machine.',
      'Click "+ Register Equipment" to add a new industrial asset.',
      'Create linked repair tickets in Maintenance & Work Orders.',
    ],
    relatedRoutes: [{ label: 'Maintenance & Work Orders', route: '/maintenance' }],
  },
  {
    route: '/purchase-orders',
    title: 'Purchasing & Purchase Orders',
    badge: 'Procurement',
    description:
      'Create vendor purchase orders, track approval status, and receive shipments to atomically increment inventory stock.',
    keywords: ['purchasing', 'procurement', 'po', 'pos'],
    actionPhrases: ['purchase order', 'purchase orders', 'create po', 'new purchase order', 'receive po', 'mark received', 'buy stock'],
    highlightAction: 'Click "+ Create PO" to submit an order, or click "Mark Received (+Stock)" on approved POs.',
    steps: [
      'Click "+ Create PO" and choose an approved supplier and inventory SKU.',
      'Orders automatically route to Workflow & Approvals for Manager/Admin sign-off.',
      'Once APPROVED, click "Mark Received (+Stock)" to replenish warehouse quantities automatically.',
    ],
    relatedRoutes: [
      { label: 'Workflow Approvals', route: '/approvals' },
      { label: 'Suppliers & Vendors', route: '/suppliers' },
    ],
  },
  {
    route: '/suppliers',
    title: 'Suppliers & Vendors',
    badge: 'Vendor Network',
    description:
      'Directory of approved suppliers with contact emails, phone numbers, addresses, lead times, and linked SKU counts.',
    keywords: ['supplier', 'suppliers', 'vendor', 'vendors'],
    actionPhrases: ['add supplier', 'new vendor', 'create supplier', 'add vendor'],
    highlightAction: 'Click "+ Add Supplier" in the top-right corner to onboard a vendor.',
    steps: [
      'Inspect delivery lead times and linked SKU counts across all approved vendors.',
      'Click "+ Add Supplier" to register a new procurement partner.',
    ],
    relatedRoutes: [{ label: 'Purchase Orders', route: '/purchase-orders' }],
  },
  {
    route: '/approvals',
    title: 'Workflow & Approvals',
    badge: 'Governance',
    description:
      'Centralized multi-stage authorization queue for pending Purchase Orders and high-cost or urgent Maintenance Work Orders.',
    keywords: ['approval', 'approvals', 'workflow', 'authorize', 'reject'],
    actionPhrases: ['approve po', 'approve request', 'reject request', 'pending approvals', 'sign off'],
    highlightAction: 'Click "Approve" or "Reject" on any PENDING item to finalize workflow authorization.',
    steps: [
      'Review pending Purchase Orders and Urgent Work Orders with requested LKR amounts.',
      'Click the green "Approve" button or red "Reject" button (requires Manager or Admin role).',
      'Real-time Socket.IO notifications alert requesters immediately upon decision.',
    ],
    relatedRoutes: [
      { label: 'Purchase Orders', route: '/purchase-orders' },
      { label: 'Maintenance', route: '/maintenance' },
    ],
  },
  {
    route: '/reports',
    title: 'Reports & Analytics',
    badge: 'Business Intelligence',
    description:
      'Executive BI suite with Monthly Performance area chart, Top Products share bars, Maintenance Cost bar chart, Total Requests donut, and JSON report export.',
    keywords: ['report', 'reports', 'analytics', 'bi', 'statistics', 'charts', 'financial'],
    actionPhrases: ['generate report', 'download report', 'export analytics', 'monthly performance'],
    highlightAction: 'Switch between Overview, Inventory, Maintenance & Financial tabs, or click "Generate Report".',
    steps: [
      'Switch across Overview, Inventory, Maintenance, and Financial tabs.',
      'Inspect Monthly Performance, Top Products valuation share, and Maintenance Cost trends.',
      'Click "Generate Report" at top-right to download a structured executive report.',
    ],
    relatedRoutes: [{ label: 'Dashboard Overview', route: '/dashboard' }],
  },
  {
    route: '/notifications',
    title: 'Notifications',
    badge: 'Real-Time Alerts',
    description:
      'Live Socket.IO alert center for low-stock threshold breaches, new purchase order approvals, and workflow completions.',
    keywords: ['notification', 'notifications', 'alerts', 'inbox', 'bell', 'unread'],
    actionPhrases: ['mark all as read', 'check alerts', 'view notifications'],
    highlightAction: 'Review unread alerts highlighted in emerald or click "Mark All as Read".',
    steps: [
      'Unread alerts appear with a glowing emerald border and NEW badge.',
      'Click "Mark All as Read" at top-right to clear your notification counter.',
    ],
    relatedRoutes: [{ label: 'Workflow Approvals', route: '/approvals' }],
  },
  {
    route: '/audit',
    title: 'Security Audit Logs',
    badge: 'Compliance',
    description:
      'Immutable append-only security ledger recording every state-changing API mutation, actor identity, RBAC role, and JSON metadata.',
    keywords: ['audit', 'compliance', 'securitylog'],
    actionPhrases: ['audit log', 'audit logs', 'security log', 'activity log', 'view audit trail'],
    highlightAction: 'Inspect chronological actor mutations, entity IDs, and metadata payloads.',
    steps: [
      'Verify every CREATE, UPDATE, ADJUST, and DECIDE event with actor role and timestamp.',
      'Note: Restricted to COMPANY_ADMIN and MANAGER roles for compliance integrity.',
    ],
    relatedRoutes: [{ label: 'System Settings', route: '/settings' }],
  },
  {
    route: '/settings',
    title: 'System Settings',
    badge: 'Configuration',
    description:
      'Configure Company Information (name, email, phone, address, timezone, currency), System Preferences (Email, SMS, Auto Backup, 2FA), and inspect the RBAC Role Matrix.',
    keywords: ['setting', 'settings', 'configuration', 'preferences', '2fa', 'backup', 'timezone', 'currency', 'rbac', 'profile'],
    actionPhrases: ['company info', 'company settings', 'change settings', 'update company', 'enable 2fa', 'two-factor', 'roles matrix'],
    highlightAction: 'Switch across Company, Users, Roles, Notifications & Security tabs, then click "Save Changes".',
    steps: [
      'Edit Company Name, Email, Phone, Address, Timezone, or Currency on the Company tab.',
      'Toggle Email Notifications, SMS Alerts, Auto Backup, and Two-Factor Auth under System Preferences.',
      'Open the Roles tab to inspect the full 4-tier RBAC permission matrix.',
    ],
    relatedRoutes: [
      { label: 'Security Audit Logs', route: '/audit' },
      { label: 'Employee Management', route: '/employees' },
    ],
  },
];

export type UiDomainKey =
  | 'employees'
  | 'departments'
  | 'inventory_low'
  | 'inventory_all'
  | 'machines_maintenance'
  | 'overdue_orders'
  | 'approvals'
  | 'purchase_orders'
  | 'suppliers'
  | 'audit_logs'
  | 'feature_tour'
  | 'navigation_only'
  | 'sop_knowledge'
  | 'executive_overview';

export interface AskOptions {
  history?: Array<{ role: string; content: string }>;
  currentPage?: string;
  openRouterKey?: string;
  openRouterModel?: string;
}

/** Fast Levenshtein edit distance so typos like "invetry", "employe", "seting", "maintanance" match reliably */
function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 3) return 99;

  const dp = Array.from({ length: a.length + 1 }, (_, i) => i);
  for (let j = 1; j <= b.length; j++) {
    let prev = dp[0];
    dp[0] = j;
    for (let i = 1; i <= a.length; i++) {
      const temp = dp[i];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i] = Math.min(dp[i] + 1, dp[i - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[a.length];
}

function tokenize(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

function fuzzyHasWord(tokens: string[], target: string): boolean {
  const t = target.toLowerCase();
  for (const tok of tokens) {
    if (tok === t) return true;
    if (t.length >= 5 && tok.length >= 4) {
      const maxDist = t.length >= 8 ? 2 : 1;
      if (editDistance(tok, t) <= maxDist) return true;
    }
    if (t.length >= 6 && tok.length >= 5 && (t.startsWith(tok) || tok.startsWith(t))) {
      return true;
    }
  }
  return false;
}

function fuzzyHasAny(tokens: string[], rawLower: string, targets: string[]): boolean {
  for (const t of targets) {
    if (t.includes(' ')) {
      if (rawLower.includes(t)) return true;
      const parts = t.split(/\s+/);
      if (parts.every((p) => fuzzyHasWord(tokens, p))) return true;
    } else if (fuzzyHasWord(tokens, t)) {
      return true;
    }
  }
  return false;
}

function normalizeRoute(rawRoute?: string | null): WebsiteFeatureDef | null {
  if (!rawRoute) return null;
  const cleaned = rawRoute.trim().toLowerCase().replace(/^https?:\/\/[^/]+/, '');
  const withSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const direct = WEBSITE_FEATURES.find((f) => f.route === withSlash);
  if (direct) return direct;
  // Fuzzy fallback on route slug
  const slug = withSlash.replace(/^\//, '').split('/')[0];
  return (
    WEBSITE_FEATURES.find(
      (f) =>
        f.route.replace('/', '') === slug ||
        f.keywords.includes(slug) ||
        editDistance(f.route.replace('/', ''), slug) <= 2,
    ) ?? null
  );
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  constructor(private readonly db: DatabaseService) {}

  async health() {
    const aiServiceUrl = process.env.AI_SERVICE_URL ?? 'http://127.0.0.1:8001';
    let reachable = false;
    try {
      const res = await fetch(`${aiServiceUrl}/health`, { signal: AbortSignal.timeout(1500) });
      reachable = res.ok;
    } catch {
      reachable = false;
    }
    return {
      ok: true,
      aiServiceUrl,
      aiServiceReachable: reachable,
      openRouterConfigured: Boolean(process.env.OPENROUTER_API_KEY),
      capabilities: [
        'website-auto-navigation',
        'live-postgresql-generative-ui',
        'openrouter-llm-ui-director',
        'fuzzy-typo-tolerant-intent',
        'sop-rag-citations',
        'rbac-permission-guard',
      ],
    };
  }

  async ask(companyId: string, role: string, question: string, opts: AskOptions = {}) {
    const ctx = await this.buildRichContext(companyId, role);
    const citations = this.matchDocuments(question, ctx.documents);

    // First compute local fuzzy intent + verified SQL Generative UI
    const baseAnalysis = this.analyzeIntentAndBuildUi(question, role, ctx, citations, opts.currentPage);

    // RBAC restriction is strictly non-negotiable
    if (baseAnalysis.mode === 'restricted') {
      return baseAnalysis;
    }

    // If OpenRouter API key is present (from UI, Vercel bridge, or Render env), let OpenRouter
    // act as Intelligent UI & Navigation Director while binding 100% real PostgreSQL UI blocks!
    const apiKey = (opts.openRouterKey || process.env.OPENROUTER_API_KEY || '').trim();
    if (apiKey) {
      const llm = await this.callOpenRouterDirector(
        apiKey,
        opts.openRouterModel || process.env.OPENROUTER_MODEL || 'openrouter/auto',
        question,
        role,
        ctx,
        baseAnalysis,
        citations,
        opts.history ?? [],
        opts.currentPage,
      );

      if (llm) {
        return llm;
      }
    }

    return baseAnalysis;
  }

  private detectNavigationAndFeature(question: string, currentPage?: string): {
    shouldMove: boolean;
    isPlatformTour: boolean;
    alsoWantsData: boolean;
    feature: WebsiteFeatureDef | null;
  } {
    const q = question.toLowerCase().trim();
    const tokens = tokenize(q);

    const isPlatformTour =
      /\b(what features|all features|website features|platform features|what can (this|you|opspilot) do|tour|all modules|all pages|sitemap|site map)\b/i.test(
        q,
      );

    // Broad natural navigation triggers (including typos & casual speech!)
    const navVerbs = [
      'go',
      'goto',
      'open',
      'move',
      'navigate',
      'switch',
      'jump',
      'visit',
      'launch',
      'redirect',
      'take me',
      'bring me',
      'head to',
      'back to',
    ];
    const whereHowTriggers = [
      'where',
      'how do i',
      'how can i',
      'how to',
      'i want to add',
      'i want add',
      'want to create',
      'want create',
      'need to add',
      'need add',
      'i want to change',
      'which page',
      'find page',
      'feature',
    ];
    const pageNouns = ['page', 'screen', 'module', 'section', 'tab', 'panel', 'console', 'menu'];

    const hasNavVerb = fuzzyHasAny(tokens, q, navVerbs);
    const hasWhereHow = fuzzyHasAny(tokens, q, whereHowTriggers);
    const hasPageNoun = fuzzyHasAny(tokens, q, pageNouns);

    const dataVerbs = [
      'how many',
      'total',
      'highest',
      'lowest',
      'most expensive',
      'average',
      'compare',
      'breakdown',
      'who works',
      'who is',
      'count',
      'list all',
      'give me data',
      'show all',
      'show me all',
      'what are our',
      'which machines',
      'which items',
    ];
    const hasStrongDataQuery = fuzzyHasAny(tokens, q, dataVerbs);

    let bestFeature: WebsiteFeatureDef | null = null;
    let bestScore = 0;

    for (const feat of WEBSITE_FEATURES) {
      let score = 0;
      const routeWord = feat.route.replace('/', '');
      if (fuzzyHasWord(tokens, routeWord)) score += 5;

      for (const phrase of feat.actionPhrases) {
        if (fuzzyHasAny(tokens, q, [phrase])) score += 7;
      }
      for (const kw of feat.keywords) {
        if (fuzzyHasWord(tokens, kw)) score += 4;
      }
      if (score > bestScore) {
        bestScore = score;
        bestFeature = feat;
      }
    }

    // Even a short command like "inventory", "settings", "employees page", "go reports"
    const isShortDirectModuleCommand = Boolean(bestFeature && tokens.length <= 3 && !hasStrongDataQuery);

    const rawShouldMove = Boolean(
      bestFeature &&
        bestScore >= 4 &&
        (hasNavVerb || hasWhereHow || (hasPageNoun && !hasStrongDataQuery) || isShortDirectModuleCommand),
    );

    const alreadyOnPage = Boolean(currentPage && bestFeature && bestFeature.route === currentPage);

    return {
      shouldMove: rawShouldMove && !alreadyOnPage,
      isPlatformTour,
      alsoWantsData: hasStrongDataQuery,
      feature: bestScore >= 4 ? bestFeature : null,
    };
  }

  /**
   * Builds rich, structured Generative UI blocks from live PostgreSQL context for ANY domain!
   */
  private buildDomainResponse(
    domain: UiDomainKey,
    question: string,
    filterKeyword: string | null,
    role: string,
    ctx: any,
    citations: Array<{ id: string; title: string; category: string; excerpt: string }>,
    navInfo: { shouldMove: boolean; feature: WebsiteFeatureDef | null },
    currentPage?: string,
  ) {
    const q = question.toLowerCase();
    const tokens = tokenize(q);
    const cur = ctx.currency === 'LKR' ? 'Rs.' : ctx.currency;
    const currencyCode = ctx.currency ?? 'LKR';

    const autoNavigate =
      navInfo.shouldMove && navInfo.feature && navInfo.feature.route !== currentPage
        ? {
            shouldMove: true,
            route: navInfo.feature.route,
            pageTitle: navInfo.feature.title,
            delayMs: 850,
            highlightAction: navInfo.feature.highlightAction,
            steps: navInfo.feature.steps,
          }
        : undefined;

    const navCardBlock =
      navInfo.feature && (navInfo.shouldMove || domain === 'navigation_only')
        ? [
            {
              type: 'navigation_card',
              title: navInfo.feature.title,
              route: navInfo.feature.route,
              description: navInfo.feature.description,
              badge: navInfo.feature.badge,
              autoMove: Boolean(autoNavigate?.shouldMove),
              steps: navInfo.feature.steps,
              relatedRoutes: navInfo.feature.relatedRoutes,
            },
          ]
        : [];

    // 1. Navigation-only
    if (domain === 'navigation_only' && navInfo.feature) {
      const feat = navInfo.feature;
      const alreadyThere = currentPage === feat.route;
      return {
        headline: alreadyThere ? `Currently Viewing ${feat.title}` : `Auto-Navigating to ${feat.title}`,
        answer: alreadyThere
          ? `You are already on ${feat.title} (${feat.route}). ${feat.highlightAction}`
          : `Found the exact module in ${feat.title} (${feat.route}) — moving you there automatically now!`,
        actionInsights: feat.steps,
        mode: 'opspilot-sql-genui',
        intent: {
          category: 'WEB_NAVIGATION',
          confidence: 0.98,
          tablesQueried: [],
          rowCount: 0,
          autoNavigate,
        },
        uiBlocks: navCardBlock,
        suggestedFollowUps: [
          `Show live database analytics for ${feat.title}`,
          'What features does this website have?',
          'Give me a complete overview of our company data',
        ],
        evidence: [`Website Feature Matched: ${feat.title} (${feat.route})`],
        citations,
      };
    }

    // 2. Platform Tour
    if (domain === 'feature_tour') {
      return {
        headline: `OpsPilot Enterprise Module Directory (${WEBSITE_FEATURES.length} Modules)`,
        answer: `OpsPilot unites HR, Supply Chain Inventory, Equipment Maintenance, Procurement, Multi-Stage Approvals, BI Reports, and Security Auditing. Click any card below or tell me where you want to go!`,
        actionInsights: [
          'Say "Go to Inventory" or "Where do I add a product?" to jump automatically.',
          'Ask about any database table to generate live interactive charts & tables in chat.',
        ],
        mode: 'opspilot-sql-genui',
        intent: {
          category: 'WEB_FEATURE_GUIDE',
          confidence: 0.97,
          tablesQueried: ['companies'],
          rowCount: WEBSITE_FEATURES.length,
        },
        uiBlocks: [
          {
            type: 'feature_catalog',
            title: 'Interactive Platform Modules (Click Any Card to Open)',
            features: WEBSITE_FEATURES.map((f) => ({
              name: f.title,
              route: f.route,
              summary: f.description,
              badge: f.badge,
            })),
          },
        ],
        suggestedFollowUps: [
          'Take me to Inventory Management',
          'Show all employees and departments',
          'Which machines had the highest maintenance cost?',
        ],
        evidence: ctx.evidence,
        citations,
      };
    }

    // 3. Employees & HR
    if (domain === 'employees' || domain === 'departments') {
      let matchedUsers = [...ctx.users];
      let scopeTitle = 'All Staff';

      const fk = (filterKeyword || '').toLowerCase().trim();
      const matchedDept = ctx.departments.find(
        (d: any) =>
          (fk && d.name.toLowerCase() === fk) ||
          new RegExp(`\\b${d.name.toLowerCase()}\\b`, 'i').test(q),
      );

      if (matchedDept && domain !== 'departments') {
        matchedUsers = matchedUsers.filter(
          (u: any) => (u.departmentName || '').toLowerCase() === matchedDept.name.toLowerCase(),
        );
        scopeTitle = `${matchedDept.name} Department`;
      } else if (fk) {
        const byKw = matchedUsers.filter((u: any) =>
          `${u.firstName} ${u.lastName} ${u.role} ${u.jobTitle || ''} ${u.departmentName || ''}`
            .toLowerCase()
            .includes(fk),
        );
        if (byKw.length > 0) {
          matchedUsers = byKw;
          scopeTitle = `Filtered: ${filterKeyword}`;
        }
      } else {
        const personHits = matchedUsers.filter(
          (u: any) =>
            tokens.includes(u.firstName.toLowerCase()) || tokens.includes(u.lastName.toLowerCase()),
        );
        if (personHits.length > 0) {
          matchedUsers = personHits;
          scopeTitle = personHits.map((p: any) => `${p.firstName} ${p.lastName}`).join(', ');
        }
      }

      const activeCount = matchedUsers.filter((u: any) => u.status === 'ACTIVE').length;

      return {
        headline: `Workforce & Department Intelligence · ${scopeTitle}`,
        answer: `${ctx.companyName} has ${ctx.employeeCount} total staff across ${ctx.departments.length} departments (${matchedUsers.length} shown in ${scopeTitle}).`,
        actionInsights: [
          `${activeCount} of ${matchedUsers.length} matched staff accounts are currently ACTIVE.`,
          `Largest department: ${ctx.departments[0]?.name || 'IT'} (${ctx.departments[0]?.memberCount || 0} members).`,
        ],
        mode: 'opspilot-sql-genui',
        intent: {
          category: autoNavigate ? 'WEB_NAVIGATION' : 'DATABASE_ANALYTICS',
          confidence: 0.96,
          tablesQueried: ['users', 'departments'],
          rowCount: matchedUsers.length,
          autoNavigate,
        },
        uiBlocks: [
          ...navCardBlock,
          {
            type: 'kpi_grid',
            title: 'HR & Organization Metrics',
            items: [
              { label: 'Matched Staff', value: String(matchedUsers.length), subtext: `of ${ctx.employeeCount} total`, tone: 'emerald' },
              { label: 'Active Status', value: String(activeCount), subtext: 'Verified accounts', tone: 'blue' },
              { label: 'Departments', value: String(ctx.departments.length), subtext: ctx.departments.map((d: any) => d.name).slice(0, 3).join(', '), tone: 'purple' },
            ],
          },
          {
            type: 'employee_cards',
            title: `Staff Profile Cards (${scopeTitle})`,
            actionRoute: '/employees',
            items: matchedUsers.slice(0, 6).map((u: any) => ({
              name: `${u.firstName} ${u.lastName}`,
              email: u.email,
              role: u.jobTitle || u.role,
              rbac: u.role,
              department: u.departmentName || 'Operations',
              active: u.status === 'ACTIVE',
            })),
          },
          {
            type: 'chart',
            title: 'Employee Distribution by Department',
            subtitle: 'Switch between Donut, Bar & Area views',
            defaultChartType: 'donut',
            data: ctx.departments.map((d: any) => ({
              name: d.name,
              value: Number(d.memberCount || 0),
            })),
          },
          {
            type: 'data_table',
            title: `Complete Staff Table (${scopeTitle})`,
            exportFilename: 'opspilot-employees.csv',
            columns: ['Employee', 'Email', 'Department', 'Role / Title', 'Status'],
            rows: matchedUsers.map((u: any) => ({
              avatarName: `${u.firstName} ${u.lastName}`,
              cells: [
                `${u.firstName} ${u.lastName}`,
                u.email,
                u.departmentName || 'Operations',
                u.jobTitle || u.role,
                u.status === 'ACTIVE' ? 'Active' : 'Suspended',
              ],
              badgeIndex: 4,
              badgeTone: u.status === 'ACTIVE' ? 'emerald' : 'rose',
            })),
          },
        ],
        suggestedFollowUps: [
          'Open Employee Management page',
          'Who works in Operations department?',
          'Show low stock inventory items',
        ],
        evidence: ctx.evidence,
        citations,
      };
    }

    // 4. Inventory (Low Stock or Full Catalog)
    if (domain === 'inventory_low' || domain === 'inventory_all') {
      const onlyZero = /\bout of stock|zero stock|empty\b/i.test(q) && !/\blow\b/i.test(q);
      let matchedItems =
        domain === 'inventory_low'
          ? ctx.items.filter((i: any) => (onlyZero ? i.quantity === 0 : i.quantity <= i.reorderLevel))
          : [...ctx.items];

      const fk = (filterKeyword || '').toLowerCase().trim();
      if (fk && domain === 'inventory_all') {
        const byKw = matchedItems.filter((i: any) =>
          `${i.name} ${i.sku} ${i.category} ${i.location || ''}`.toLowerCase().includes(fk),
        );
        if (byKw.length > 0) matchedItems = byKw;
      }

      const totalUnits = ctx.items.reduce((s: number, i: any) => s + i.quantity, 0);
      const totalVal = ctx.items.reduce((s: number, i: any) => s + i.quantity * i.unitCost, 0);
      const outCount = ctx.items.filter((i: any) => i.quantity === 0).length;

      return {
        headline:
          domain === 'inventory_low'
            ? `Replenishment Alert · ${matchedItems.length} Critical SKU(s)`
            : `Inventory & Warehouse Valuation (${ctx.items.length} SKUs)`,
        answer:
          domain === 'inventory_low'
            ? matchedItems.length > 0
              ? `${matchedItems.length} SKU(s) are at or below reorder levels (${outCount} completely out of stock). Review the visual stock gauges below or jump to Inventory Management to restock.`
              : 'All warehouse SKUs are currently healthy and above reorder thresholds.'
            : `Warehouse holds ${totalUnits.toLocaleString()} units across ${ctx.items.length} SKUs valued at ${cur} ${totalVal.toLocaleString()} (${ctx.lowStock.length} low-stock, ${outCount} out-of-stock).`,
        actionInsights: [
          outCount > 0
            ? `${outCount} item(s) have 0 stock on hand — raise a Purchase Order immediately.`
            : 'Zero complete stockouts detected.',
          `Total warehouse asset value: ${cur} ${totalVal.toLocaleString()}.`,
        ],
        mode: 'opspilot-sql-genui',
        intent: {
          category: autoNavigate ? 'WEB_NAVIGATION' : 'DATABASE_ANALYTICS',
          confidence: 0.97,
          tablesQueried: ['inventory_items', 'suppliers'],
          rowCount: matchedItems.length,
          autoNavigate,
        },
        uiBlocks: [
          ...navCardBlock,
          {
            type: 'kpi_grid',
            title: 'Live Warehouse Stock Telemetry',
            items: [
              { label: 'Total Units', value: totalUnits.toLocaleString(), subtext: `${ctx.items.length} SKUs tracked`, tone: 'emerald' },
              { label: 'Low Stock', value: String(ctx.lowStock.length), subtext: 'At/below reorder point', tone: 'amber' },
              { label: 'Out of Stock', value: String(outCount), subtext: '0 quantity remaining', tone: 'rose' },
              { label: 'Total Valuation', value: `${cur} ${Math.round(totalVal / 1000).toLocaleString()}K`, subtext: `${cur} ${totalVal.toLocaleString()}`, tone: 'blue' },
            ],
          },
          {
            type: 'inventory_cards',
            title: domain === 'inventory_low' ? 'Critical Stock Gauge Cards' : 'Top Inventory Product Cards',
            actionRoute: '/inventory',
            items: matchedItems.slice(0, 6).map((i: any) => ({
              sku: i.sku,
              name: i.name,
              category: i.category,
              quantity: i.quantity,
              reorderLevel: i.reorderLevel,
              unitCost: `${cur} ${Number(i.unitCost).toLocaleString()}`,
              status: i.quantity === 0 ? 'Out of Stock' : i.quantity <= i.reorderLevel ? 'Low Stock' : 'In Stock',
              tone: i.quantity === 0 ? 'rose' : i.quantity <= i.reorderLevel ? 'amber' : 'emerald',
            })),
          },
          {
            type: 'chart',
            title: 'Inventory Valuation by Product',
            subtitle: `Quantity × Unit Cost (${cur})`,
            defaultChartType: 'bar',
            valuePrefix: `${cur} `,
            data: [...ctx.items]
              .sort((a: any, b: any) => b.quantity * b.unitCost - a.quantity * a.unitCost)
              .slice(0, 6)
              .map((i: any) => ({
                name: i.name.length > 15 ? `${i.name.slice(0, 14)}…` : i.name,
                value: Math.round(i.quantity * i.unitCost),
              })),
          },
          {
            type: 'data_table',
            title: 'Inventory Ledger Table',
            exportFilename: 'opspilot-inventory.csv',
            columns: ['SKU', 'Product', 'Category', 'Qty / Reorder', `Unit Cost (${cur})`, 'Status'],
            rows: matchedItems.map((i: any) => ({
              cells: [
                i.sku,
                i.name,
                i.category,
                `${i.quantity} / ${i.reorderLevel}`,
                `${cur} ${Number(i.unitCost).toLocaleString()}`,
                i.quantity === 0 ? 'Out of Stock' : i.quantity <= i.reorderLevel ? 'Low Stock' : 'In Stock',
              ],
              badgeIndex: 5,
              badgeTone: i.quantity === 0 ? 'rose' : i.quantity <= i.reorderLevel ? 'amber' : 'emerald',
            })),
          },
        ],
        suggestedFollowUps: [
          'Take me to Inventory Management to add stock',
          'Open Purchasing to create a Purchase Order',
          'Show approved suppliers and lead times',
        ],
        evidence: ctx.evidence,
        citations,
      };
    }

    // 5. Approvals & Workflow
    if (domain === 'approvals') {
      const canDecide = (ROLE_RANK[role] ?? 1) >= ROLE_RANK.MANAGER;
      return {
        headline: `Workflow Authorization Queue (${ctx.pendingApprovals.length} Pending)`,
        answer:
          ctx.allApprovals.length > 0
            ? `Found ${ctx.pendingApprovals.length} pending approval request(s) across ${ctx.allApprovals.length} workflow items. ${
                canDecide ? 'Use the interactive Approve / Reject buttons directly inside the card below!' : ''
              }`
            : 'Zero pending workflow approvals — your authorization queue is clear.',
        actionInsights: [
          canDecide
            ? 'Your role is authorized to approve or reject pending requests right inside chat.'
            : 'Manager or Admin role is required to execute approval sign-off.',
        ],
        mode: 'opspilot-sql-genui',
        intent: {
          category: autoNavigate ? 'WEB_NAVIGATION' : 'DATABASE_ANALYTICS',
          confidence: 0.97,
          tablesQueried: ['approvals', 'purchase_orders', 'work_orders'],
          rowCount: ctx.allApprovals.length,
          autoNavigate,
        },
        uiBlocks: [
          ...navCardBlock,
          {
            type: 'kpi_grid',
            items: [
              { label: 'Pending Sign-Off', value: String(ctx.pendingApprovals.length), subtext: 'Awaiting decision', tone: 'amber' },
              { label: 'Total Requests', value: String(ctx.allApprovals.length), subtext: 'POs & Escalations', tone: 'blue' },
              { label: 'Decision Authority', value: canDecide ? 'Authorized' : 'Read-Only', subtext: role, tone: canDecide ? 'emerald' : 'rose' },
            ],
          },
          {
            type: 'action_cards',
            title: 'Interactive Approval Cards',
            items: ctx.allApprovals.slice(0, 8).map((a: any) => ({
              id: a.id,
              entityType: 'APPROVAL',
              title: a.title,
              subtitle: `${a.type} · Requested by ${a.requesterName || 'System'}`,
              amount: a.amount ? `${cur} ${Number(a.amount).toLocaleString()}` : undefined,
              status: a.status,
              canExecute: canDecide && a.status === 'PENDING',
            })),
          },
        ],
        suggestedFollowUps: [
          'Open Workflow & Approvals page',
          'Show all purchase orders',
          'Show overdue maintenance work orders',
        ],
        evidence: ctx.evidence,
        citations,
      };
    }

    // 6. Purchase Orders & Suppliers
    if (domain === 'purchase_orders' || domain === 'suppliers') {
      const totalPo = ctx.purchaseOrders.reduce((s: number, p: any) => s + p.total, 0);
      if (domain === 'suppliers') {
        return {
          headline: `Approved Vendor & Supplier Directory (${ctx.suppliers.length} Partners)`,
          answer: `${ctx.companyName} maintains ${ctx.suppliers.length} active supplier relationships supporting warehouse replenishment.`,
          actionInsights: [
            `Fastest vendor lead time: ${Math.min(...(ctx.suppliers.map((s: any) => s.leadTimeDays) as number[]), 3)} days.`,
          ],
          mode: 'opspilot-sql-genui',
          intent: {
            category: autoNavigate ? 'WEB_NAVIGATION' : 'DATABASE_ANALYTICS',
            confidence: 0.95,
            tablesQueried: ['suppliers', 'inventory_items'],
            rowCount: ctx.suppliers.length,
            autoNavigate,
          },
          uiBlocks: [
            ...navCardBlock,
            {
              type: 'kpi_grid',
              items: [
                { label: 'Approved Suppliers', value: String(ctx.suppliers.length), subtext: 'Verified partners', tone: 'emerald' },
                { label: 'Purchase Orders', value: String(ctx.purchaseOrders.length), subtext: `${cur} ${totalPo.toLocaleString()}`, tone: 'blue' },
              ],
            },
            {
              type: 'data_table',
              title: 'Vendor Directory & Lead Times',
              exportFilename: 'opspilot-suppliers.csv',
              columns: ['Supplier Name', 'Email', 'Phone', 'Lead Time', 'Linked SKUs'],
              rows: ctx.suppliers.map((s: any) => ({
                cells: [s.name, s.email || '—', s.phone || '—', `${s.leadTimeDays} days`, `${s.itemCount} SKUs`],
                badgeIndex: 3,
                badgeTone: s.leadTimeDays <= 4 ? 'emerald' : 'blue',
              })),
            },
          ],
          suggestedFollowUps: ['Open Suppliers page', 'Show all purchase orders', 'Show low stock items'],
          evidence: ctx.evidence,
          citations,
        };
      }

      return {
        headline: `Procurement & Purchase Orders (${cur} ${totalPo.toLocaleString()})`,
        answer: `Tracked ${ctx.purchaseOrders.length} purchase order(s) totaling ${cur} ${totalPo.toLocaleString()} across ${ctx.suppliers.length} vendors.`,
        actionInsights: [
          `${ctx.purchaseOrders.filter((p: any) => p.status === 'PENDING_APPROVAL').length} PO(s) currently awaiting workflow sign-off.`,
        ],
        mode: 'opspilot-sql-genui',
        intent: {
          category: autoNavigate ? 'WEB_NAVIGATION' : 'DATABASE_ANALYTICS',
          confidence: 0.96,
          tablesQueried: ['purchase_orders', 'suppliers'],
          rowCount: ctx.purchaseOrders.length,
          autoNavigate,
        },
        uiBlocks: [
          ...navCardBlock,
          {
            type: 'kpi_grid',
            items: [
              { label: 'Total PO Volume', value: `${cur} ${totalPo.toLocaleString()}`, subtext: `${ctx.purchaseOrders.length} orders`, tone: 'emerald' },
              { label: 'Suppliers', value: String(ctx.suppliers.length), subtext: 'Active vendors', tone: 'blue' },
              {
                label: 'Pending Approval',
                value: String(ctx.purchaseOrders.filter((p: any) => p.status === 'PENDING_APPROVAL').length),
                subtext: 'Workflow queue',
                tone: 'amber',
              },
            ],
          },
          {
            type: 'chart',
            title: 'Purchase Order Totals',
            defaultChartType: 'bar',
            valuePrefix: `${cur} `,
            data: ctx.purchaseOrders.slice(0, 6).map((p: any) => ({ name: p.number, value: p.total })),
          },
          {
            type: 'data_table',
            title: 'Purchase Orders Table',
            exportFilename: 'opspilot-pos.csv',
            columns: ['PO Number', 'Supplier', `Amount (${cur})`, 'Origin', 'Status'],
            rows: ctx.purchaseOrders.map((p: any) => ({
              cells: [
                `#${p.number}`,
                p.supplierName,
                `${cur} ${p.total.toLocaleString()}`,
                p.autoGenerated ? 'Auto Low-Stock' : 'Manual',
                p.status,
              ],
              badgeIndex: 4,
              badgeTone:
                p.status === 'APPROVED' || p.status === 'RECEIVED'
                  ? 'emerald'
                  : p.status === 'PENDING_APPROVAL'
                    ? 'amber'
                    : 'rose',
            })),
          },
        ],
        suggestedFollowUps: ['Open Purchasing page', 'Show pending workflow approvals', 'Show suppliers'],
        evidence: ctx.evidence,
        citations,
      };
    }

    // 7. Maintenance, Equipment Costs & Work Orders
    if (domain === 'machines_maintenance' || domain === 'overdue_orders') {
      const maxCost = Math.max(1, ...(ctx.topCostAssets.map((a: any) => a.cost) as number[]));
      const totalSpend = ctx.topCostAssets.reduce((s: number, a: any) => s + a.cost, 0);
      const openOrders = ctx.rawWorkOrders.filter(
        (w: any) => w.status !== 'COMPLETED' && w.status !== 'CANCELLED',
      );
      const overdueOrders = ctx.rawWorkOrders.filter((w: any) => w.isOverdue);
      const ordersToShow = domain === 'overdue_orders' ? overdueOrders : ctx.rawWorkOrders;

      const costSummary = ctx.topCostAssets.length
        ? `Highest maintenance costs across authorized equipment: ${ctx.topCostAssets
            .map(
              (a: any) =>
                `${a.asset} — ${currencyCode} ${Number(a.cost).toLocaleString()} (${a.orders} order${
                  a.orders === 1 ? '' : 's'
                })`,
            )
            .join('; ')}.`
        : 'No maintenance cost records found yet.';

      return {
        headline:
          domain === 'overdue_orders'
            ? `Overdue Maintenance Alert (${overdueOrders.length} Tickets)`
            : `Equipment Maintenance Spend & Work Orders`,
        answer:
          domain === 'overdue_orders'
            ? `Identified ${overdueOrders.length} overdue work order(s) out of ${openOrders.length} active tickets.`
            : costSummary,
        actionInsights: [
          ctx.topCostAssets[0]
            ? `Highest cost asset: ${ctx.topCostAssets[0].asset} at ${cur} ${Number(ctx.topCostAssets[0].cost).toLocaleString()}.`
            : 'All equipment operating normally.',
          `${overdueOrders.length} work order(s) are past their SLA due date.`,
        ],
        mode: 'opspilot-sql-genui',
        intent: {
          category: autoNavigate ? 'WEB_NAVIGATION' : 'DATABASE_ANALYTICS',
          confidence: 0.97,
          tablesQueried: ['assets', 'work_orders'],
          rowCount: ordersToShow.length,
          autoNavigate,
        },
        uiBlocks: [
          ...navCardBlock,
          {
            type: 'kpi_grid',
            title: 'Maintenance & Equipment Telemetry',
            items: [
              { label: 'Total Spend', value: `${cur} ${totalSpend.toLocaleString()}`, subtext: `${ctx.assetCount} machines`, tone: 'emerald' },
              { label: 'Active Tickets', value: String(openOrders.length), subtext: `${ctx.rawWorkOrders.length} total orders`, tone: 'blue' },
              { label: 'Overdue SLA', value: String(overdueOrders.length), subtext: 'Requires dispatch', tone: overdueOrders.length > 0 ? 'rose' : 'emerald' },
            ],
          },
          ...(ctx.topCostAssets.length > 0
            ? [
                {
                  type: 'ranked_list',
                  title: 'Top Machines by Maintenance Spend',
                  subtitle: 'Live SQL aggregation · assets & work_orders',
                  actionLabel: 'Open Analytics',
                  actionRoute: '/reports',
                  items: ctx.topCostAssets.slice(0, 5).map((a: any, idx: number) => ({
                    rank: idx + 1,
                    name: a.name || a.asset,
                    subtitle: `${a.code} · ${a.orders} work order(s)`,
                    value: `${cur} ${Number(a.cost).toLocaleString()}`,
                    percent: Math.max(14, Math.round((Number(a.cost) / maxCost) * 100)),
                  })),
                },
                {
                  type: 'chart',
                  title: 'Maintenance Cost by Machine',
                  subtitle: 'Interactive Bar / Area / Donut chart',
                  defaultChartType: 'bar',
                  valuePrefix: `${cur} `,
                  data: ctx.topCostAssets.map((a: any) => ({
                    name: a.name || a.code,
                    value: Number(a.cost),
                  })),
                },
              ]
            : []),
          {
            type: 'data_table',
            title: domain === 'overdue_orders' ? 'Overdue Work Orders' : 'Work Orders Ledger',
            exportFilename: 'opspilot-work-orders.csv',
            columns: ['Work Order', 'Equipment', 'Priority', `Cost (${cur})`, 'Status'],
            rows: ordersToShow.slice(0, 10).map((w: any) => ({
              cells: [
                w.title,
                w.assetName ? `${w.assetName} (${w.assetCode})` : 'Facility',
                w.priority,
                `${cur} ${Number(w.cost).toLocaleString()}`,
                w.isOverdue ? 'OVERDUE' : w.status,
              ],
              badgeIndex: 4,
              badgeTone: w.isOverdue
                ? 'rose'
                : w.status === 'COMPLETED'
                  ? 'emerald'
                  : w.status === 'IN_PROGRESS'
                    ? 'amber'
                    : 'blue',
            })),
          },
        ],
        suggestedFollowUps: [
          'Take me to Maintenance & Work Orders',
          'Open Equipment Assets registry',
          'Show low stock spare parts in inventory',
        ],
        evidence: ctx.evidence,
        citations,
      };
    }

    // 8. Audit Logs
    if (domain === 'audit_logs') {
      return {
        headline: `Security Audit Ledger (${ctx.auditLogs.length} Recent Events)`,
        answer: `Showing the latest immutable state-mutation records across ${ctx.companyName}.`,
        actionInsights: ['Every POST/PATCH/DELETE request is recorded with actor role & metadata.'],
        mode: 'opspilot-sql-genui',
        intent: {
          category: autoNavigate ? 'WEB_NAVIGATION' : 'DATABASE_ANALYTICS',
          confidence: 0.95,
          tablesQueried: ['audit_logs', 'users'],
          rowCount: ctx.auditLogs.length,
          autoNavigate,
        },
        uiBlocks: [
          ...navCardBlock,
          {
            type: 'data_table',
            title: 'Security Audit Events',
            exportFilename: 'opspilot-audit.csv',
            columns: ['Actor', 'Role', 'Action', 'Entity', 'Time'],
            rows: ctx.auditLogs.slice(0, 10).map((l: any) => ({
              cells: [
                l.actorName || 'System',
                l.actorRole || 'SYSTEM',
                l.action,
                l.entity,
                new Date(l.createdAt).toLocaleTimeString(),
              ],
              badgeIndex: 2,
              badgeTone: 'emerald',
            })),
          },
        ],
        suggestedFollowUps: ['Open Security Audit Logs page', 'Open System Settings'],
        evidence: ctx.evidence,
        citations,
      };
    }

    // 9. SOP Knowledge Base
    if (domain === 'sop_knowledge' && citations.length > 0) {
      return {
        headline: `SOP Policy Match · ${citations[0].title}`,
        answer: `${citations[0].excerpt}`,
        actionInsights: citations.map((c) => `Referenced SOP: ${c.title} (${c.category})`),
        mode: 'opspilot-sql-genui',
        intent: {
          category: 'SOP_KNOWLEDGE',
          confidence: 0.94,
          tablesQueried: ['documents'],
          rowCount: citations.length,
          autoNavigate,
        },
        uiBlocks: [
          ...navCardBlock,
          {
            type: 'kpi_grid',
            title: 'Knowledge Graph Retrieval',
            items: [
              { label: 'Matched SOPs', value: String(citations.length), subtext: `of ${ctx.documents.length} indexed`, tone: 'emerald' },
              { label: 'Category', value: citations[0].category, subtext: citations[0].title, tone: 'blue' },
            ],
          },
        ],
        suggestedFollowUps: [
          'Which machines had the highest maintenance cost?',
          'Take me to Maintenance & Work Orders',
        ],
        evidence: ctx.evidence,
        citations,
      };
    }

    // 10. Full Executive Overview (Rich Multi-Card Bento Dashboard inside Chat!)
    const totalInvValue = ctx.items.reduce((s: number, i: any) => s + i.quantity * i.unitCost, 0);
    const totalPoValue = ctx.purchaseOrders.reduce((s: number, p: any) => s + p.total, 0);
    const maxAssetCost = Math.max(1, ...(ctx.topCostAssets.map((a: any) => a.cost) as number[]));

    return {
      headline: `${ctx.companyName} · Live Executive Intelligence`,
      answer: `Live PostgreSQL snapshot across all departments: ${
        role === 'VIEWER' ? 'Read-only scope' : `${ctx.employeeCount} employees`
      }, ${ctx.items.length} inventory SKUs (${cur} ${totalInvValue.toLocaleString()}), ${ctx.assetCount} machines, and ${ctx.pendingApprovals.length} pending approval(s).`,
      actionInsights: [
        `${ctx.lowStock.length} inventory SKU(s) need replenishment attention.`,
        `${ctx.pendingApprovals.length} workflow approval(s) are awaiting sign-off.`,
      ],
      mode: 'opspilot-sql-genui',
      intent: {
        category: autoNavigate ? 'WEB_NAVIGATION' : 'DATABASE_ANALYTICS',
        confidence: 0.91,
        tablesQueried: ['companies', 'users', 'inventory_items', 'assets', 'work_orders', 'purchase_orders', 'approvals'],
        rowCount: ctx.items.length + ctx.rawWorkOrders.length,
        autoNavigate,
      },
      uiBlocks: [
        ...navCardBlock,
        {
          type: 'kpi_grid',
          title: 'Cross-Platform Operational KPIs',
          items: [
            ...(role !== 'VIEWER'
              ? [{ label: 'Total Staff', value: String(ctx.employeeCount), subtext: `${ctx.departments.length} departments`, tone: 'emerald' as const }]
              : []),
            { label: 'Inventory Value', value: `${cur} ${Math.round(totalInvValue / 1000).toLocaleString()}K`, subtext: `${ctx.lowStock.length} low stock`, tone: 'blue' as const },
            { label: 'Active Work Orders', value: String(ctx.rawWorkOrders.filter((w: any) => w.status !== 'COMPLETED').length), subtext: `${ctx.assetCount} machines`, tone: 'amber' as const },
            { label: 'Monthly Purchasing', value: `${cur} ${Math.round(totalPoValue / 1000).toLocaleString()}K`, subtext: `${ctx.pendingApprovals.length} pending approvals`, tone: 'purple' as const },
          ],
        },
        ...(ctx.topCostAssets.length > 0
          ? [
              {
                type: 'ranked_list',
                title: 'Highest-Spend Equipment',
                actionLabel: 'Open Reports',
                actionRoute: '/reports',
                items: ctx.topCostAssets.slice(0, 3).map((a: any, idx: number) => ({
                  rank: idx + 1,
                  name: a.name || a.asset,
                  subtitle: `${a.code} · ${a.orders} order(s)`,
                  value: `${cur} ${Number(a.cost).toLocaleString()}`,
                  percent: Math.max(15, Math.round((Number(a.cost) / maxAssetCost) * 100)),
                })),
              },
              {
                type: 'chart',
                title: 'Equipment Maintenance Spend',
                defaultChartType: 'area',
                valuePrefix: `${cur} `,
                data: ctx.topCostAssets.map((a: any) => ({ name: a.name || a.code, value: Number(a.cost) })),
              },
            ]
          : []),
      ],
      suggestedFollowUps: [
        'Show all employees and department cards',
        'Show low stock and out of stock inventory',
        'Take me to Reports & Analytics',
        'What features does this website have?',
      ],
      evidence: ctx.evidence,
      citations,
    };
  }

  private analyzeIntentAndBuildUi(
    question: string,
    role: string,
    ctx: any,
    citations: Array<{ id: string; title: string; category: string; excerpt: string }>,
    currentPage?: string,
  ) {
    const q = question.toLowerCase().trim();
    const tokens = tokenize(q);

    // 0. Strict RBAC Guard for VIEWER
    if (
      role === 'VIEWER' &&
      fuzzyHasAny(tokens, q, ['employee', 'employees', 'staff', 'salary', 'headcount', 'roster', 'hr', 'personnel'])
    ) {
      return {
        headline: 'RBAC Access Governance Restriction',
        answer:
          'Access restricted: Your current VIEWER role is not authorized to query employee headcount, personal HR profiles, or salary records under OpsPilot RBAC governance.',
        actionInsights: ['Switch to an Employee, Manager, or Admin account to inspect HR data.'],
        mode: 'restricted',
        intent: {
          category: 'DATABASE_ANALYTICS',
          confidence: 0.99,
          tablesQueried: ['users (RBAC blocked)'],
          rowCount: 0,
        },
        uiBlocks: [
          {
            type: 'kpi_grid',
            title: 'Session Security Scope',
            items: [
              { label: 'Your Role', value: 'VIEWER', subtext: 'Read-only auditor', tone: 'amber' },
              { label: 'HR Directory', value: 'Restricted', subtext: 'Requires EMPLOYEE+', tone: 'rose' },
              { label: 'Permitted Assets', value: String(ctx.assetCount), subtext: 'Authorized', tone: 'emerald' },
            ],
          },
        ],
        suggestedFollowUps: [
          'Which machines have the highest maintenance costs?',
          'Show low stock inventory items',
          'Open Reports & Analytics page',
        ],
        evidence: ctx.evidence,
        citations,
      };
    }

    if (
      (ROLE_RANK[role] ?? 1) < ROLE_RANK.MANAGER &&
      fuzzyHasAny(tokens, q, ['audit', 'audit log', 'security log'])
    ) {
      return {
        headline: 'RBAC Access Governance Restriction',
        answer: 'Access restricted: Security Audit Logs require MANAGER or COMPANY_ADMIN privileges.',
        actionInsights: [],
        mode: 'restricted',
        intent: {
          category: 'DATABASE_ANALYTICS',
          confidence: 0.99,
          tablesQueried: ['audit_logs (RBAC blocked)'],
          rowCount: 0,
        },
        uiBlocks: [],
        suggestedFollowUps: ['Show dashboard overview', 'Which machines have the highest maintenance costs?'],
        evidence: ctx.evidence,
        citations,
      };
    }

    const navInfo = this.detectNavigationAndFeature(question, currentPage);

    if (navInfo.isPlatformTour) {
      return this.buildDomainResponse('feature_tour', question, null, role, ctx, citations, navInfo, currentPage);
    }

    if (navInfo.shouldMove && navInfo.feature && !navInfo.alsoWantsData) {
      return this.buildDomainResponse(
        this.routeToDomain(navInfo.feature.route, role),
        question,
        null,
        role,
        ctx,
        citations,
        navInfo,
        currentPage,
      );
    }

    // Fuzzy domain classification across all 15 PostgreSQL tables
    let domain: UiDomainKey = 'executive_overview';

    const mentionsPerson = ctx.users.some(
      (u: any) =>
        tokens.includes(u.firstName.toLowerCase()) || tokens.includes(u.lastName.toLowerCase()),
    );

    if (
      mentionsPerson ||
      fuzzyHasAny(tokens, q, [
        'employee',
        'employees',
        'staff',
        'headcount',
        'department',
        'departments',
        'hr',
        'manager',
        'managers',
        'engineer',
        'accountant',
        'roster',
        'worker',
      ])
    ) {
      domain = 'employees';
    } else if (
      fuzzyHasAny(tokens, q, [
        'low stock',
        'out of stock',
        'reorder',
        'shortage',
        'restock',
        'running out',
        'zero stock',
      ])
    ) {
      domain = 'inventory_low';
    } else if (
      fuzzyHasAny(tokens, q, [
        'inventory',
        'stock',
        'sku',
        'product',
        'products',
        'warehouse',
        'laptop',
        'monitor',
        'chair',
        'mouse',
        'printer',
        'bearing',
        'electronics',
        'furniture',
        'valuation',
        'items',
      ])
    ) {
      domain = 'inventory_all';
    } else if (fuzzyHasAny(tokens, q, ['approval', 'approvals', 'workflow', 'sign off', 'authorize'])) {
      domain = 'approvals';
    } else if (fuzzyHasAny(tokens, q, ['supplier', 'suppliers', 'vendor', 'vendors', 'lead time'])) {
      domain = 'suppliers';
    } else if (fuzzyHasAny(tokens, q, ['purchase order', 'purchase orders', 'purchasing', 'procurement', 'po'])) {
      domain = 'purchase_orders';
    } else if (fuzzyHasAny(tokens, q, ['overdue', 'late order'])) {
      domain = 'overdue_orders';
    } else if (
      fuzzyHasAny(tokens, q, [
        'machine',
        'machines',
        'asset',
        'assets',
        'equipment',
        'cost',
        'costs',
        'expensive',
        'spend',
        'maintenance',
        'work order',
        'work orders',
        'generator',
        'compressor',
        'hvac',
        'cnc',
        'conveyor',
        'repair',
        'breakdown',
      ])
    ) {
      domain = 'machines_maintenance';
    } else if (fuzzyHasAny(tokens, q, ['audit', 'security log', 'compliance'])) {
      domain = 'audit_logs';
    } else if (citations.length > 0 && fuzzyHasAny(tokens, q, ['sop', 'policy', 'procedure', 'lockout', 'threshold', 'manual'])) {
      domain = 'sop_knowledge';
    } else if (navInfo.feature && !navInfo.alsoWantsData) {
      domain = this.routeToDomain(navInfo.feature.route, role);
    }

    return this.buildDomainResponse(domain, question, null, role, ctx, citations, navInfo, currentPage);
  }

  private routeToDomain(route: string, role: string): UiDomainKey {
    switch (route) {
      case '/inventory':
        return 'inventory_all';
      case '/employees':
        return role === 'VIEWER' ? 'navigation_only' : 'employees';
      case '/departments':
        return 'departments';
      case '/maintenance':
      case '/assets':
        return 'machines_maintenance';
      case '/approvals':
        return 'approvals';
      case '/purchase-orders':
        return 'purchase_orders';
      case '/suppliers':
        return 'suppliers';
      case '/audit':
        return role === 'VIEWER' ? 'navigation_only' : 'audit_logs';
      case '/dashboard':
      case '/reports':
        return 'executive_overview';
      default:
        return 'navigation_only';
    }
  }

  private normalizeUiDomain(raw: any, route: string | undefined, role: string): UiDomainKey {
    const val = String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/[\s-]+/g, '_');

    const map: Record<string, UiDomainKey> = {
      employees: 'employees',
      employee: 'employees',
      staff: 'employees',
      hr: 'employees',
      departments: 'departments',
      department: 'departments',
      inventory_low: 'inventory_low',
      low_stock: 'inventory_low',
      inventory_all: 'inventory_all',
      inventory: 'inventory_all',
      stock: 'inventory_all',
      machines_maintenance: 'machines_maintenance',
      maintenance: 'machines_maintenance',
      machines: 'machines_maintenance',
      assets: 'machines_maintenance',
      overdue_orders: 'overdue_orders',
      overdue: 'overdue_orders',
      approvals: 'approvals',
      approval: 'approvals',
      purchase_orders: 'purchase_orders',
      procurement: 'purchase_orders',
      purchasing: 'purchase_orders',
      suppliers: 'suppliers',
      supplier: 'suppliers',
      audit_logs: 'audit_logs',
      audit: 'audit_logs',
      feature_tour: 'feature_tour',
      navigation_only: 'navigation_only',
      sop_knowledge: 'sop_knowledge',
      sop: 'sop_knowledge',
      executive_overview: 'executive_overview',
      overview: 'executive_overview',
    };

    if (map[val]) {
      if (role === 'VIEWER' && (map[val] === 'employees' || map[val] === 'audit_logs')) {
        return 'executive_overview';
      }
      return map[val];
    }

    if (route) {
      return this.routeToDomain(route, role);
    }

    return 'executive_overview';
  }

  /**
   * OpenRouter Intelligent UI & Auto-Navigation Director!
   * Understands ANY natural phrasing/typos/language, chooses exact targetRoute + uiDomain + customHighlights,
   * and binds 100% real PostgreSQL Generative UI blocks so output is NEVER plain text!
   */
  private async callOpenRouterDirector(
    apiKey: string,
    preferredModel: string,
    question: string,
    role: string,
    ctx: any,
    baseAnalysis: any,
    citations: any[],
    history: Array<{ role: string; content: string }>,
    currentPage?: string,
  ): Promise<any | null> {
    const modelsToTry = Array.from(
      new Set([
        preferredModel,
        'openrouter/auto',
        'meta-llama/llama-3.3-70b-instruct:free',
        'google/gemma-3-27b-it:free',
      ]),
    );

    const routeGuide = WEBSITE_FEATURES.map(
      (f) => `${f.route} -> ${f.title} (${f.actionPhrases.join(', ')})`,
    ).join('\n');

    const compactDbSnapshot = {
      company: ctx.companyName,
      currency: ctx.currency,
      role,
      currentPage: currentPage || '/ai-assistant',
      counts: {
        employees: ctx.employeeCount,
        departments: ctx.departments.length,
        inventorySkus: ctx.items.length,
        lowStockSkus: ctx.lowStock.length,
        machines: ctx.assetCount,
        workOrders: ctx.rawWorkOrders.length,
        purchaseOrders: ctx.purchaseOrders.length,
        pendingApprovals: ctx.pendingApprovals.length,
      },
      employeesSample: role === 'VIEWER' ? [] : ctx.users.slice(0, 12),
      departments: ctx.departments,
      inventoryItems: ctx.items.slice(0, 15),
      topCostMachines: ctx.topCostAssets,
      workOrders: ctx.rawWorkOrders.slice(0, 10),
      purchaseOrders: ctx.purchaseOrders.slice(0, 8),
      suppliers: ctx.suppliers,
      pendingApprovals: ctx.pendingApprovals,
      sopCitations: citations,
    };

    const systemPrompt = `You are OpsPilot AI Director inside an enterprise web platform.
Your job is to classify the user's request (even if it has typos or casual English) and return ONLY a JSON object that drives BOTH:
1. AUTOMATIC PAGE NAVIGATION ("shouldMove": true + "targetRoute") whenever the user wants to open/go/move/visit a page OR asks WHERE/HOW to use a website feature (e.g. add product, add employee, export CSV, change settings/2FA, view reports, approve PO).
2. GENERATIVE UI DATASET SELECTION ("uiDomain") whenever the user asks about company/database data so rich visual charts, cards, and tables render automatically underneath!

AVAILABLE ROUTES:
${routeGuide}

AVAILABLE uiDomain VALUES:
- "navigation_only" (purely moving to or explaining a website feature)
- "feature_tour" (asking what features the website has)
- "employees" (staff, HR, people, roles, departments)
- "departments" (department comparison)
- "inventory_low" (low stock, out of stock, restock alerts)
- "inventory_all" (products, SKUs, stock quantities, inventory value)
- "machines_maintenance" (machines, equipment costs, work orders, repairs)
- "overdue_orders" (overdue / late work orders)
- "approvals" (pending approvals, workflow sign-off)
- "purchase_orders" (POs, purchasing spend)
- "suppliers" (vendors, supplier lead times)
- "audit_logs" (security audit history)
- "sop_knowledge" (SOP procedures/policies)
- "executive_overview" (general company summary / health / multi-area question)

CRITICAL RULES:
- NEVER write markdown tables (| col |) or long raw bullet lists inside "answer"! Keep "answer" to 1-2 crisp, natural executive sentences because interactive UI cards, charts, and tables will automatically display the data below!
- Output STRICT valid JSON ONLY (no markdown code fences):
{
  "headline": "Crisp 4-8 word visual card title",
  "answer": "1-2 sentence executive insight citing real numbers from snapshot",
  "actionInsights": ["Short actionable bullet 1", "Short actionable bullet 2"],
  "shouldMove": boolean,
  "targetRoute": "/dashboard" | "/employees" | "/departments" | "/inventory" | "/maintenance" | "/assets" | "/purchase-orders" | "/suppliers" | "/approvals" | "/reports" | "/notifications" | "/audit" | "/settings" | null,
  "uiDomain": "employees" | "departments" | "inventory_low" | "inventory_all" | "machines_maintenance" | "overdue_orders" | "approvals" | "purchase_orders" | "suppliers" | "audit_logs" | "feature_tour" | "navigation_only" | "sop_knowledge" | "executive_overview",
  "filterKeyword": "optional single filter word like IT or Electronics or null",
  "customHighlights": [
    { "label": "Metric Label", "value": "Exact Value", "subtext": "2-4 words", "tone": "emerald" | "blue" | "amber" | "rose" | "purple" }
  ],
  "suggestedFollowUps": ["Follow-up 1", "Follow-up 2", "Follow-up 3"]
}

LIVE DATABASE SNAPSHOT:
${JSON.stringify(compactDbSnapshot)}`;

    const recentHistory = history
      .slice(-4)
      .filter((m) => m && typeof m.content === 'string')
      .map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content.slice(0, 400),
      }));

    for (const model of modelsToTry) {
      try {
        const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://opspilot.app',
            'X-Title': 'OpsPilot Enterprise AI Platform',
          },
          body: JSON.stringify({
            model,
            temperature: 0.15,
            messages: [
              { role: 'system', content: systemPrompt },
              ...recentHistory,
              { role: 'user', content: question },
            ],
          }),
          signal: AbortSignal.timeout(14000),
        });

        if (!res.ok) continue;
        const body = await res.json();
        const rawText: string = body?.choices?.[0]?.message?.content?.trim() ?? '';
        if (!rawText) continue;

        const parsed = this.tryParseJsonObject(rawText);
        if (parsed) {
          const matchedFeat = normalizeRoute(parsed.targetRoute);
          const wantsMove = Boolean(parsed.shouldMove ?? parsed.shouldAutoNavigate);
          const navInfo = {
            shouldMove: Boolean(
              (wantsMove && matchedFeat && matchedFeat.route !== currentPage) ||
                baseAnalysis.intent?.autoNavigate?.shouldMove,
            ),
            feature:
              matchedFeat ||
              (baseAnalysis.intent?.autoNavigate?.route
                ? normalizeRoute(baseAnalysis.intent.autoNavigate.route)
                : null),
          };

          const chosenDomain: UiDomainKey = this.normalizeUiDomain(
            parsed.uiDomain,
            navInfo.feature?.route,
            role,
          );

          const domainBuilt = this.buildDomainResponse(
            chosenDomain,
            question,
            typeof parsed.filterKeyword === 'string' && parsed.filterKeyword !== 'null'
              ? parsed.filterKeyword
              : null,
            role,
            ctx,
            citations,
            navInfo,
            currentPage,
          );

          const objectHighlights = Array.isArray(parsed.customHighlights)
            ? parsed.customHighlights.filter((h: any) => h && typeof h === 'object' && h.label)
            : [];
          const stringHighlights = Array.isArray(parsed.customHighlights)
            ? parsed.customHighlights.filter((h: any) => typeof h === 'string')
            : [];

          // Prepend LLM custom spotlight cards if provided and distinct
          const customKpis =
            objectHighlights.length > 0
              ? [
                  {
                    type: 'kpi_grid',
                    title: 'AI Spotlight Metrics',
                    items: objectHighlights.slice(0, 4).map((h: any) => ({
                      label: String(h.label || 'Metric'),
                      value: String(h.value || '—'),
                      subtext: h.subtext ? String(h.subtext) : undefined,
                      tone: ['emerald', 'blue', 'amber', 'rose', 'purple'].includes(h.tone)
                        ? h.tone
                        : 'emerald',
                    })),
                  },
                ]
              : [];

          // Avoid duplicate consecutive kpi_grids if domainBuilt already starts with one
          const mergedBlocks =
            customKpis.length > 0 && domainBuilt.uiBlocks.some((b: any) => b.type === 'kpi_grid')
              ? domainBuilt.uiBlocks
              : [...customKpis, ...domainBuilt.uiBlocks];

          const rawSummary = parsed.answer || parsed.executiveSummary || '';
          const rawInsights =
            Array.isArray(parsed.actionInsights) && parsed.actionInsights.length > 0
              ? parsed.actionInsights
              : stringHighlights;
          const rawFollowUps = parsed.suggestedFollowUps || parsed.followUps;

          return {
            ...domainBuilt,
            headline: parsed.headline || domainBuilt.headline,
            answer: this.cleanPlainSentence(rawSummary) || domainBuilt.answer,
            actionInsights:
              rawInsights.length > 0 ? rawInsights.slice(0, 3) : domainBuilt.actionInsights,
            mode: 'openrouter-genui',
            modelUsed: body?.model || model,
            uiBlocks: mergedBlocks,
            suggestedFollowUps:
              Array.isArray(rawFollowUps) && rawFollowUps.length > 0
                ? rawFollowUps.slice(0, 4)
                : domainBuilt.suggestedFollowUps,
          };
        }

        // Safety net if a free model returned non-JSON prose: strip markdown noise AND keep full baseAnalysis.uiBlocks + autoNavigate!
        return {
          ...baseAnalysis,
          answer: this.cleanPlainSentence(rawText) || baseAnalysis.answer,
          mode: 'openrouter-genui',
          modelUsed: body?.model || model,
        };
      } catch (err) {
        this.logger.warn(`OpenRouter model ${model} failed: ${(err as Error).message}`);
      }
    }

    return null;
  }

  private tryParseJsonObject(raw: string): any | null {
    const stripped = raw.replace(/```json/gi, '').replace(/```/g, '').trim();
    const first = stripped.indexOf('{');
    const last = stripped.lastIndexOf('}');
    if (first === -1 || last <= first) return null;
    try {
      return JSON.parse(stripped.slice(first, last + 1));
    } catch {
      return null;
    }
  }

  /** Strips ugly markdown tables, code fences, and raw `**` / `###` syntax so text is always clean */
  private cleanPlainSentence(raw?: string): string {
    if (!raw) return '';
    return raw
      .split('\n')
      .filter((line) => !line.trim().startsWith('|') && !line.trim().startsWith('```'))
      .join(' ')
      .replace(/#{1,6}\s+/g, '')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\s{2,}/g, ' ')
      .trim()
      .slice(0, 500);
  }

  private async buildRichContext(companyId: string, role: string) {
    const userRank = ROLE_RANK[role] ?? 1;
    const isViewer = userRank <= ROLE_RANK.VIEWER;
    const canSeeAudit = userRank >= ROLE_RANK.MANAGER;

    const [
      company,
      orders,
      items,
      suppliers,
      assets,
      users,
      departments,
      purchaseOrders,
      approvals,
      auditLogs,
      allDocs,
    ] = await Promise.all([
      this.db.one<{ name: string; currency: string; timezone: string }>(
        `SELECT name, currency, timezone FROM "companies" WHERE id = $1`,
        [companyId],
      ),
      this.db.many<any>(
        `SELECT w.id, w.title, w.status, w.priority, w.type,
                w.estimated_cost AS "estimatedCost", w.actual_cost AS "actualCost",
                w.due_date AS "dueDate",
                a.code AS "assetCode", a.name AS "assetName"
         FROM "work_orders" w
         LEFT JOIN "assets" a ON a.id = w.asset_id
         WHERE w.company_id = $1
         ORDER BY w.created_at DESC
         LIMIT 60`,
        [companyId],
      ),
      this.db.many<any>(
        `SELECT i.sku, i.name, i.category, i.unit, i.quantity,
                i.reorder_level AS "reorderLevel", i.unit_cost AS "unitCost",
                i.location, s.name AS "supplierName"
         FROM "inventory_items" i
         LEFT JOIN "suppliers" s ON s.id = i.supplier_id
         WHERE i.company_id = $1
         ORDER BY i.quantity ASC, i.sku ASC
         LIMIT 150`,
        [companyId],
      ),
      this.db.many<any>(
        `SELECT s.name, s.email, s.phone, s.lead_time_days AS "leadTimeDays",
                COUNT(i.id)::int AS "itemCount"
         FROM "suppliers" s
         LEFT JOIN "inventory_items" i ON i.supplier_id = s.id
         WHERE s.company_id = $1
         GROUP BY s.id
         ORDER BY s.name ASC`,
        [companyId],
      ),
      this.db.many<any>(
        `SELECT code, name, category, location, status,
                next_maintenance_at AS "nextMaintenanceAt"
         FROM "assets"
         WHERE company_id = $1
         LIMIT 100`,
        [companyId],
      ),
      isViewer
        ? Promise.resolve([] as any[])
        : this.db.many<any>(
            `SELECT u.first_name AS "firstName", u.last_name AS "lastName",
                    u.email, u.role, u.status, u.job_title AS "jobTitle",
                    d.name AS "departmentName"
             FROM "users" u
             LEFT JOIN "departments" d ON d.id = u.department_id
             WHERE u.company_id = $1
             ORDER BY u.created_at ASC
             LIMIT 100`,
            [companyId],
          ),
      this.db.many<any>(
        `SELECT d.name, d.description, COUNT(u.id)::int AS "memberCount"
         FROM "departments" d
         LEFT JOIN "users" u ON u.department_id = d.id
         WHERE d.company_id = $1
         GROUP BY d.id
         ORDER BY "memberCount" DESC, d.name ASC`,
        [companyId],
      ),
      this.db.many<any>(
        `SELECT po.number, po.status, po.auto_generated AS "autoGenerated",
                po.total, s.name AS "supplierName"
         FROM "purchase_orders" po
         JOIN "suppliers" s ON s.id = po.supplier_id
         WHERE po.company_id = $1
         ORDER BY po.created_at DESC
         LIMIT 30`,
        [companyId],
      ),
      this.db.many<any>(
        `SELECT ap.id, ap.title, ap.type, ap.status, ap.amount,
                u.first_name || ' ' || u.last_name AS "requesterName"
         FROM "approvals" ap
         LEFT JOIN "users" u ON u.id = ap.requested_by_id
         WHERE ap.company_id = $1
         ORDER BY (ap.status = 'PENDING') DESC, ap.created_at DESC
         LIMIT 25`,
        [companyId],
      ),
      canSeeAudit
        ? this.db.many<any>(
            `SELECT l.action, l.entity, l.created_at AS "createdAt",
                    u.first_name || ' ' || u.last_name AS "actorName",
                    u.role AS "actorRole"
             FROM "audit_logs" l
             LEFT JOIN "users" u ON u.id = l.actor_id
             WHERE l.company_id = $1
             ORDER BY l.created_at DESC
             LIMIT 20`,
            [companyId],
          )
        : Promise.resolve([] as any[]),
      this.db.many<any>(
        `SELECT id, title, category, min_role AS "minRole", content
         FROM "documents" WHERE company_id = $1 ORDER BY created_at DESC LIMIT 50`,
        [companyId],
      ),
    ]);

    const authorizedDocs = allDocs.filter((d) => (ROLE_RANK[d.minRole] ?? 1) <= userRank);
    const normalizedItems = items.map((i) => ({
      name: i.name,
      sku: i.sku,
      category: i.category,
      unit: i.unit,
      quantity: Number(i.quantity),
      reorderLevel: Number(i.reorderLevel),
      unitCost: Number(i.unitCost ?? 0),
      location: i.location,
      supplierName: i.supplierName,
    }));
    const lowStock = normalizedItems.filter((i) => i.quantity <= i.reorderLevel);

    const costsByAsset: Record<string, { asset: string; name: string; code: string; cost: number; orders: number }> = {};
    const now = Date.now();
    const rawWorkOrders = orders.map((o) => {
      const cost = Number(o.actualCost) > 0 ? Number(o.actualCost) : Number(o.estimatedCost ?? 0);
      const key = o.assetCode || 'UNASSIGNED';
      const label = o.assetCode ? `${o.assetCode} (${o.assetName})` : 'Unassigned';
      if (!costsByAsset[key]) {
        costsByAsset[key] = { asset: label, name: o.assetName || label, code: key, cost: 0, orders: 0 };
      }
      costsByAsset[key].cost += cost;
      costsByAsset[key].orders += 1;

      const isOverdue =
        o.status !== 'COMPLETED' &&
        o.status !== 'CANCELLED' &&
        Boolean(o.dueDate && new Date(o.dueDate).getTime() < now);

      return {
        id: o.id,
        title: o.title,
        status: o.status,
        priority: o.priority,
        assetCode: o.assetCode,
        assetName: o.assetName,
        asset: label,
        cost,
        isOverdue,
      };
    });

    const topCostAssets = Object.values(costsByAsset)
      .sort((a, b) => b.cost - a.cost)
      .slice(0, 6);

    const pendingApprovals = approvals.filter((a) => a.status === 'PENDING');
    const currency = company?.currency ?? 'LKR';

    const evidence = [
      `Tenant scope: ${company?.name ?? companyId} (${orders.length} work orders, ${items.length} inventory SKUs, ${assets.length} industrial assets).`,
      lowStock.length
        ? `${lowStock.length} SKU(s) at or below reorder threshold: ${lowStock.map((i) => `${i.sku} (${i.quantity}/${i.reorderLevel})`).join(', ')}.`
        : 'All inventory SKUs are above reorder levels.',
      topCostAssets.length
        ? `Top maintenance spend: ${topCostAssets[0].asset} at ${currency} ${topCostAssets[0].cost.toLocaleString()}.`
        : 'No maintenance spend recorded yet.',
      `RBAC enforcement: queried with role ${role} (${authorizedDocs.length}/${allDocs.length} knowledge documents authorized).`,
    ];

    return {
      currency,
      companyName: company?.name ?? 'Company',
      users,
      departments,
      items: normalizedItems,
      lowStock,
      suppliers: suppliers.map((s) => ({
        ...s,
        leadTimeDays: Number(s.leadTimeDays ?? 5),
        itemCount: Number(s.itemCount ?? 0),
      })),
      rawWorkOrders,
      workOrders: rawWorkOrders,
      topCostAssets,
      employeeCount: isViewer ? 0 : users.length,
      employeeDataRestricted: isViewer,
      assetCount: assets.length,
      purchaseOrders: purchaseOrders.map((p) => ({
        number: p.number,
        status: p.status,
        autoGenerated: Boolean(p.autoGenerated),
        total: Number(p.total ?? 0),
        supplierName: p.supplierName,
      })),
      allApprovals: approvals,
      pendingApprovals: pendingApprovals.map((a) => ({
        id: a.id,
        title: a.title,
        type: a.type,
        amount: Number(a.amount ?? 0),
      })),
      auditLogs,
      documents: authorizedDocs.map((d) => ({
        id: d.id,
        title: d.title,
        category: d.category,
        content: d.content,
      })),
      evidence,
    };
  }

  private matchDocuments(question: string, docs: Array<{ id: string; title: string; category: string; content: string }>) {
    const stop = new Set([
      'what',
      'which',
      'have',
      'this',
      'that',
      'with',
      'from',
      'the',
      'and',
      'for',
      'are',
      'show',
      'any',
      'how',
      'page',
      'open',
      'where',
    ]);
    const tokens = (question.toLowerCase().match(/[a-z0-9]{3,}/g) ?? []).filter((w) => !stop.has(w));
    if (!tokens.length) return [];

    return docs
      .map((d) => {
        const hay = `${d.title} ${d.content}`.toLowerCase();
        const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
        return { doc: d, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ doc }) => ({
        id: doc.id,
        title: doc.title,
        category: doc.category,
        excerpt: doc.content.slice(0, 240) + (doc.content.length > 240 ? '…' : ''),
      }));
  }

  async addDocument(companyId: string, dto: { title: string; content: string; category?: string; minRole?: string }) {
    return this.db.one(
      `INSERT INTO "documents" (company_id, title, category, min_role, content)
       VALUES ($1, $2, COALESCE($3, 'SOP'), COALESCE($4, 'VIEWER')::"Role", $5)
       RETURNING id, company_id AS "companyId", title, category, min_role AS "minRole",
                 content, created_at AS "createdAt"`,
      [companyId, dto.title.trim(), dto.category ?? 'SOP', dto.minRole ?? 'VIEWER', dto.content.trim()],
    );
  }

  async listDocuments(companyId: string, role: string) {
    const rank = ROLE_RANK[role] ?? 1;
    const docs = await this.db.many<any>(
      `SELECT id, company_id AS "companyId", title, category, min_role AS "minRole",
              content, created_at AS "createdAt"
       FROM "documents"
       WHERE company_id = $1
       ORDER BY created_at DESC`,
      [companyId],
    );
    return docs.filter((d) => (ROLE_RANK[d.minRole] ?? 1) <= rank);
  }
}
