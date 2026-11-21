import { AiService } from './ai.service';

describe('AiService — Rich Generative UI + Auto-Navigation + OpenRouter Director', () => {
  const dbMock: any = {
    one: jest.fn(async () => ({
      name: 'OpsPilot (Pvt) Ltd',
      currency: 'LKR',
      timezone: 'Asia/Colombo',
    })),
    many: jest.fn(async (sql: string) => {
      if (sql.includes('FROM "inventory_items"')) {
        return [
          {
            sku: 'BRG-6205',
            name: 'SKF Deep Groove Bearing',
            category: 'Bearings',
            unit: 'pcs',
            quantity: 2,
            reorderLevel: 10,
            unitCost: 4500,
            location: 'Rack A1',
            supplierName: 'Lanka Industrial Bearings',
          },
          {
            sku: 'OIL-HYD',
            name: 'Hydraulic Oil ISO 46',
            category: 'Lubricants',
            unit: 'L',
            quantity: 0,
            reorderLevel: 5,
            unitCost: 12000,
            location: 'Tank B2',
            supplierName: 'Ceylon Petro Supply',
          },
        ];
      }
      if (sql.includes('FROM "users"')) {
        return [
          {
            firstName: 'Kasun',
            lastName: 'Perera',
            email: 'admin@demo.local',
            role: 'COMPANY_ADMIN',
            status: 'ACTIVE',
            jobTitle: 'Plant Director',
            departmentName: 'Operations',
          },
          {
            firstName: 'Nimali',
            lastName: 'Silva',
            email: 'manager@demo.local',
            role: 'MANAGER',
            status: 'ACTIVE',
            jobTitle: 'Inventory Manager',
            departmentName: 'Supply Chain',
          },
        ];
      }
      if (sql.includes('FROM "departments"')) {
        return [
          { name: 'Operations', description: 'Plant Floor', memberCount: 1 },
          { name: 'Supply Chain', description: 'Warehousing', memberCount: 1 },
        ];
      }
      if (sql.includes('FROM "work_orders"')) {
        return [
          {
            id: 'wo-1',
            title: 'Generator Load Test',
            status: 'COMPLETED',
            priority: 'HIGH',
            type: 'PREVENTIVE',
            estimatedCost: 125000,
            actualCost: 125000,
            assetCode: 'GEN-001',
            assetName: 'Generator #1',
          },
        ];
      }
      if (sql.includes('FROM "assets"')) {
        return [
          {
            code: 'GEN-001',
            name: 'Generator #1',
            category: 'Power',
            location: 'Bay 1',
            status: 'OPERATIONAL',
          },
        ];
      }
      return [];
    }),
    query: jest.fn(async () => ({ rows: [] })),
  };

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('auto-navigates reliably even with typos ("pls open inventry") and renders navigation_card + inventory UI', async () => {
    const svc = new AiService(dbMock);
    const res = await svc.ask('c-1', 'COMPANY_ADMIN', 'pls open inventry page', {
      currentPage: '/ai-assistant',
    });

    expect(res.intent.autoNavigate?.shouldMove).toBe(true);
    expect(res.intent.autoNavigate?.route).toBe('/inventory');
    expect(res.uiBlocks.some((b) => b.type === 'navigation_card')).toBe(true);
    expect(res.uiBlocks.some((b) => b.type === 'kpi_grid')).toBe(true);
    expect(res.uiBlocks.some((b) => b.type === 'inventory_cards')).toBe(true);
  });

  it('always renders rich UI blocks + auto-navigation when OpenRouter API key is active (never plain text)', async () => {
    const svc = new AiService(dbMock);

    jest.spyOn(global as any, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                headline: 'Team Directory & Department Overview',
                executiveSummary: 'OpsPilot has 2 active staff members across Operations and Supply Chain.',
                customHighlights: [
                  'Kasun Perera leads Operations as Plant Director.',
                  'Nimali Silva manages Supply Chain inventory.',
                ],
                shouldAutoNavigate: true,
                targetRoute: 'employees', // missing leading slash on purpose to test normalizeRoute!
                uiDomain: 'EMPLOYEES',
                followUps: ['Open department structure', 'Check pending approvals'],
              }),
            },
          },
        ],
      }),
    });

    const res = await svc.ask('c-1', 'COMPANY_ADMIN', 'show me our staff and take me there', {
      currentPage: '/dashboard',
      openRouterKey: 'sk-or-v1-test-key',
      openRouterModel: 'openrouter/auto',
    });

    expect(res.mode).toBe('openrouter-genui');
    expect(res.headline).toBe('Team Directory & Department Overview');
    expect(res.actionInsights.length).toBeGreaterThanOrEqual(2);
    // Even though LLM returned "employees" without "/", normalizeRoute maps it to "/employees"
    expect(res.intent.autoNavigate?.shouldMove).toBe(true);
    expect(res.intent.autoNavigate?.route).toBe('/employees');
    // Rich UI blocks are always rendered!
    expect(res.uiBlocks.some((b) => b.type === 'navigation_card')).toBe(true);
    expect(res.uiBlocks.some((b) => b.type === 'employee_cards')).toBe(true);
    expect(res.uiBlocks.some((b) => b.type === 'kpi_grid')).toBe(true);
    expect(res.uiBlocks.some((b) => b.type === 'chart')).toBe(true);
    expect(res.uiBlocks.some((b) => b.type === 'data_table')).toBe(true);
  });

  it('strips raw markdown tables/asterisks if an OpenRouter free model returns non-JSON text while keeping rich UI', async () => {
    const svc = new AiService(dbMock);

    jest.spyOn(global as any, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content:
                '### Inventory Report\n| SKU | Qty |\n|---|---|\n| BRG-6205 | 2 |\n**Hydraulic Oil** is currently out of stock and needs immediate replenishment.',
            },
          },
        ],
      }),
    });

    const res = await svc.ask('c-1', 'COMPANY_ADMIN', 'tell me about stock levels', {
      currentPage: '/ai-assistant',
      openRouterKey: 'sk-or-v1-test-key',
    });

    expect(res.answer).not.toContain('|---|');
    expect(res.answer).not.toContain('**');
    expect(res.uiBlocks.some((b) => b.type === 'inventory_cards')).toBe(true);
    expect(res.uiBlocks.some((b) => b.type === 'kpi_grid')).toBe(true);
  });
});
