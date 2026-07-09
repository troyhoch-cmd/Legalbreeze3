export interface UXContract {
  id: string;
  description: string;
  requirements: string[];
  testCases: string[];
}

export const GLOBAL_UX_CONTRACTS: UXContract[] = [
  {
    id: 'persistent-context',
    description: 'Persistent context headers must remain visible and stable across workflow states',
    requirements: [
      'Context header appears immediately upon results/data load',
      'Context header remains visible across all work-product tabs',
      'No layout shift when context header appears (CLS < 0.1)',
      'Context survives tab switches without reset',
      'Context is restored correctly from history',
    ],
    testCases: [
      'Load research results and verify header appears within 100ms',
      'Switch between all tabs and verify header content unchanged',
      'Measure CLS during results load',
      'Restore from history and verify context matches',
    ],
  },
  {
    id: 'confidence-semantics',
    description: 'Confidence indicators must never rely solely on color',
    requirements: [
      'Each confidence level has text label',
      'Each confidence level has distinct icon',
      'Help tooltip explains confidence meaning',
      'Tooltip accessible via keyboard (focusable trigger)',
      'Screen reader announces confidence level and description',
    ],
    testCases: [
      'Disable CSS colors and verify confidence still distinguishable',
      'Tab to confidence indicator and verify tooltip opens',
      'Use screen reader to navigate to confidence and verify announcement',
    ],
  },
  {
    id: 'modal-accessibility',
    description: 'All modals/drawers must follow accessibility contract',
    requirements: [
      'Focus moves to modal heading or first focusable on open',
      'Focus trapped within modal while open',
      'Escape key closes modal',
      'Focus returns to trigger element on close',
      'Background scroll locked while modal open',
      'Modal has role="dialog" and aria-modal="true"',
      'Modal has aria-labelledby pointing to heading',
    ],
    testCases: [
      'Open modal and verify focus moves correctly',
      'Tab through modal and verify focus stays within',
      'Press Escape and verify modal closes and focus returns',
      'Check DOM for correct ARIA attributes',
    ],
  },
  {
    id: 'tab-accessibility',
    description: 'Tab interfaces must follow WAI-ARIA tabs pattern',
    requirements: [
      'Tab list has role="tablist"',
      'Tabs have role="tab" and correct aria-selected',
      'Tab panels have role="tabpanel" and aria-labelledby',
      'Arrow keys navigate between tabs',
      'Home/End navigate to first/last tab',
      'Only active tab in tab sequence (tabindex management)',
    ],
    testCases: [
      'Verify correct ARIA roles and properties',
      'Use arrow keys to navigate tabs',
      'Use Home/End to jump to extremes',
      'Verify only active tab receives focus on tab key',
    ],
  },
  {
    id: 'error-recovery',
    description: 'Error states must provide clear recovery paths',
    requirements: [
      'Error message explains what went wrong',
      'Error state offers actionable recovery option',
      'Low evidence/no results states are visually distinct',
      'Retry controls available from error state',
      'Scope adjustment suggestion when relevant',
    ],
    testCases: [
      'Trigger error and verify message clarity',
      'Verify retry button is present and functional',
      'Simulate low-evidence result and verify alert',
    ],
  },
  {
    id: 'touch-targets',
    description: 'All interactive elements must meet minimum touch target size',
    requirements: [
      'Buttons minimum 44x44px touch target',
      'Links minimum 44x44px touch target or adequate spacing',
      'Form inputs minimum 44px height',
      'Tab buttons meet minimum size on mobile',
    ],
    testCases: [
      'Measure all button dimensions at mobile viewport',
      'Verify adequate spacing between adjacent targets',
    ],
  },
  {
    id: 'trust-evidence-consistency',
    description: 'Trust/compliance badges must follow consistent patterns',
    requirements: [
      'All badges use identical scope wording patterns',
      'Last-reviewed date visible on badge details',
      'Evidence request CTA present and functional',
      'Badge details accessible via keyboard',
      'Consistent visual hierarchy across all badges',
    ],
    testCases: [
      'Compare scope wording across all badges',
      'Verify last-reviewed dates are present',
      'Click through evidence request flow',
      'Navigate badges with keyboard only',
    ],
  },
  {
    id: 'analytics-consistency',
    description: 'Analytics events must follow consistent schema',
    requirements: [
      'Event deduplication prevents double-counting',
      'Consistent attribution across entry points',
      'Tab switch events not double-counted on restore',
      'Citation clicks tracked once per session',
      'Workflow context preserved in event metadata',
    ],
    testCases: [
      'Rapid-click button and verify single event',
      'Navigate via different entry points and compare attribution',
      'Restore from history and verify no duplicate events',
    ],
  },
];

export type ContractTestStatus = 'passed' | 'failed' | 'skipped' | 'pending';

export interface ContractTestResult {
  contractId: string;
  testCase: string;
  status: ContractTestStatus;
  details?: string;
  timestamp: number;
}

const testResults: ContractTestResult[] = [];

export function recordContractTest(
  contractId: string,
  testCase: string,
  status: ContractTestStatus,
  details?: string
): void {
  testResults.push({
    contractId,
    testCase,
    status,
    details,
    timestamp: Date.now(),
  });

  if (import.meta.env.DEV) {
    const emoji = status === 'passed' ? 'check' : status === 'failed' ? 'x' : 'o';
    console.log(`[UX Contract Test] [${emoji}] ${contractId}: ${testCase}`, details || '');
  }
}

export function getContractTestResults(): ContractTestResult[] {
  return [...testResults];
}

export function getContractComplianceReport(): {
  totalContracts: number;
  tested: number;
  passed: number;
  failed: number;
  coverage: number;
  failures: ContractTestResult[];
} {
  const contractIds = new Set(testResults.map(r => r.contractId));
  const passed = testResults.filter(r => r.status === 'passed').length;
  const failed = testResults.filter(r => r.status === 'failed');

  return {
    totalContracts: GLOBAL_UX_CONTRACTS.length,
    tested: contractIds.size,
    passed,
    failed: failed.length,
    coverage: contractIds.size / GLOBAL_UX_CONTRACTS.length,
    failures: failed,
  };
}

export function clearContractTests(): void {
  testResults.length = 0;
}

export function runAutomatedContractChecks(rootElement: HTMLElement): ContractTestResult[] {
  const results: ContractTestResult[] = [];

  const modals = rootElement.querySelectorAll('[role="dialog"]');
  modals.forEach((modal, index) => {
    const hasAriaModal = modal.getAttribute('aria-modal') === 'true';
    const hasLabelledBy = modal.hasAttribute('aria-labelledby') || modal.hasAttribute('aria-label');

    results.push({
      contractId: 'modal-accessibility',
      testCase: `Modal ${index + 1} has aria-modal="true"`,
      status: hasAriaModal ? 'passed' : 'failed',
      timestamp: Date.now(),
    });

    results.push({
      contractId: 'modal-accessibility',
      testCase: `Modal ${index + 1} has accessible name`,
      status: hasLabelledBy ? 'passed' : 'failed',
      timestamp: Date.now(),
    });
  });

  const tabLists = rootElement.querySelectorAll('[role="tablist"]');
  tabLists.forEach((tabList, index) => {
    const tabs = tabList.querySelectorAll('[role="tab"]');
    const hasProperTabs = tabs.length > 0;
    const hasSelectedTab = Array.from(tabs).some(
      tab => tab.getAttribute('aria-selected') === 'true'
    );

    results.push({
      contractId: 'tab-accessibility',
      testCase: `Tablist ${index + 1} has tabs with proper roles`,
      status: hasProperTabs ? 'passed' : 'failed',
      timestamp: Date.now(),
    });

    results.push({
      contractId: 'tab-accessibility',
      testCase: `Tablist ${index + 1} has selected tab`,
      status: hasSelectedTab ? 'passed' : 'failed',
      timestamp: Date.now(),
    });
  });

  const buttons = rootElement.querySelectorAll('button, [role="button"], a[href]');
  let touchTargetFailures = 0;
  buttons.forEach((button) => {
    const rect = button.getBoundingClientRect();
    if (rect.width < 44 || rect.height < 44) {
      touchTargetFailures++;
    }
  });

  results.push({
    contractId: 'touch-targets',
    testCase: 'All interactive elements meet 44px minimum',
    status: touchTargetFailures === 0 ? 'passed' : 'failed',
    details: touchTargetFailures > 0 ? `${touchTargetFailures} elements below minimum size` : undefined,
    timestamp: Date.now(),
  });

  results.forEach(result => {
    recordContractTest(result.contractId, result.testCase, result.status, result.details);
  });

  return results;
}

export function exportContractReport(): string {
  const report = getContractComplianceReport();
  const detailedResults = getContractTestResults();

  const output = {
    generatedAt: new Date().toISOString(),
    summary: report,
    contracts: GLOBAL_UX_CONTRACTS.map(contract => ({
      ...contract,
      testResults: detailedResults.filter(r => r.contractId === contract.id),
    })),
  };

  return JSON.stringify(output, null, 2);
}
