type EventCategory =
  | 'navigation'
  | 'demo'
  | 'conversion'
  | 'engagement'
  | 'onboarding'
  | 'workflow'
  | 'trust';

type EventAction =
  | 'page_view'
  | 'cta_click'
  | 'demo_start'
  | 'demo_complete'
  | 'demo_step'
  | 'role_toggle'
  | 'role_select'
  | 'pricing_view'
  | 'plan_select'
  | 'contact_form_submit'
  | 'signup_start'
  | 'signup_complete'
  | 'feature_click'
  | 'sample_output_view'
  | 'document_upload'
  | 'research_query'
  | 'draft_generate'
  | 'onboarding_step'
  | 'onboarding_complete'
  | 'task_card_click'
  | 'task_card_hover'
  | 'quick_task_click'
  | 'evaluation_start'
  | 'evaluation_complete'
  | 'security_request'
  | 'compliance_badge_click'
  | 'first_action_complete'
  | 'time_to_first_action'
  | 'workflow_abandon';

interface AnalyticsEvent {
  category: EventCategory;
  action: EventAction;
  label?: string;
  value?: number;
  metadata?: Record<string, unknown>;
}

interface UserProperties {
  firmSize?: string;
  role?: string;
  plan?: string;
  firmId?: string;
  entryPoint?: string;
  selectedRole?: string;
}

interface WorkflowContext {
  role?: string;
  task?: string;
  module?: string;
  entryPoint?: string;
  timestamp?: number;
}

let currentWorkflowContext: WorkflowContext = {};
let sessionStartTime: number = Date.now();
const firedOnceEvents = new Set<string>();
const recentEvents = new Map<string, number>();
const EVENT_DEBOUNCE_MS = 500;

function generateEventKey(event: AnalyticsEvent): string {
  return `${event.category}:${event.action}:${event.label || ''}`;
}

export function trackEvent(event: AnalyticsEvent): void {
  const eventKey = generateEventKey(event);
  const now = Date.now();
  const lastFired = recentEvents.get(eventKey);

  if (lastFired && now - lastFired < EVENT_DEBOUNCE_MS) {
    if (import.meta.env.DEV) {
      console.log('[Analytics Event] Debounced:', eventKey);
    }
    return;
  }

  recentEvents.set(eventKey, now);

  const enrichedEvent = {
    ...event,
    metadata: {
      ...event.metadata,
      sessionDuration: Date.now() - sessionStartTime,
      workflowContext: currentWorkflowContext,
      timestamp: new Date().toISOString(),
      eventKey,
    },
  };

  if (import.meta.env.DEV) {
    console.log('[Analytics Event]', enrichedEvent);
  }
}

export function trackEventOnce(eventId: string, event: AnalyticsEvent): void {
  const uniqueKey = `${eventId}:${generateEventKey(event)}`;

  if (firedOnceEvents.has(uniqueKey)) {
    if (import.meta.env.DEV) {
      console.log('[Analytics Event] Already fired once:', uniqueKey);
    }
    return;
  }

  firedOnceEvents.add(uniqueKey);
  trackEvent(event);
}

export function resetOnceEvents(): void {
  firedOnceEvents.clear();
}

export function trackPageView(path: string, title?: string): void {
  trackEvent({
    category: 'navigation',
    action: 'page_view',
    label: path,
    metadata: { title },
  });
}

export function trackCTAClick(ctaName: string, destination?: string, ctaLocation?: string): void {
  trackEvent({
    category: 'conversion',
    action: 'cta_click',
    label: ctaName,
    metadata: { destination, ctaLocation, role: currentWorkflowContext.role },
  });
}

export function trackDemoStart(demoType: 'contract' | 'research'): void {
  trackEvent({
    category: 'demo',
    action: 'demo_start',
    label: demoType,
  });
}

export function trackDemoStep(demoType: string, step: number, stepName: string): void {
  trackEvent({
    category: 'demo',
    action: 'demo_step',
    label: `${demoType}_step_${step}`,
    value: step,
    metadata: { stepName },
  });
}

export function trackDemoComplete(demoType: 'contract' | 'research'): void {
  trackEvent({
    category: 'demo',
    action: 'demo_complete',
    label: demoType,
  });
}

export function trackRoleToggle(role: string): void {
  currentWorkflowContext.role = role;
  trackEvent({
    category: 'engagement',
    action: 'role_toggle',
    label: role,
  });
}

export function trackRoleSelect(role: string, source: string): void {
  currentWorkflowContext = {
    ...currentWorkflowContext,
    role,
    entryPoint: source,
    timestamp: Date.now(),
  };
  trackEvent({
    category: 'workflow',
    action: 'role_select',
    label: role,
    metadata: { source },
  });
}

export function trackTaskCardClick(
  taskName: string,
  role: string,
  expectedModule: string,
  expectedOutput: string
): void {
  currentWorkflowContext = {
    ...currentWorkflowContext,
    task: taskName,
    module: expectedModule,
    role,
    timestamp: Date.now(),
  };
  trackEvent({
    category: 'workflow',
    action: 'task_card_click',
    label: taskName,
    metadata: { role, expectedModule, expectedOutput },
  });
}

export function trackQuickTaskClick(taskName: string, expectedOutput: string): void {
  currentWorkflowContext = {
    ...currentWorkflowContext,
    task: taskName,
    timestamp: Date.now(),
  };
  trackEvent({
    category: 'workflow',
    action: 'quick_task_click',
    label: taskName,
    metadata: { expectedOutput },
  });
}

export function trackFirstActionComplete(actionType: string): void {
  const timeToFirstAction = currentWorkflowContext.timestamp
    ? Date.now() - currentWorkflowContext.timestamp
    : null;

  trackEvent({
    category: 'workflow',
    action: 'first_action_complete',
    label: actionType,
    value: timeToFirstAction ?? undefined,
    metadata: { timeToFirstAction },
  });
}

export function trackTimeToFirstAction(durationMs: number): void {
  trackEvent({
    category: 'workflow',
    action: 'time_to_first_action',
    value: durationMs,
    metadata: { durationMs, durationSeconds: Math.round(durationMs / 1000) },
  });
}

export function trackWorkflowAbandon(step: string, reason?: string): void {
  trackEvent({
    category: 'workflow',
    action: 'workflow_abandon',
    label: step,
    metadata: { reason, context: currentWorkflowContext },
  });
}

export function trackPricingView(plan?: string): void {
  trackEvent({
    category: 'conversion',
    action: 'pricing_view',
    label: plan,
  });
}

export function trackPlanSelect(plan: string, billingCycle: 'monthly' | 'annual'): void {
  trackEvent({
    category: 'conversion',
    action: 'plan_select',
    label: plan,
    metadata: { billingCycle },
  });
}

export function trackContactFormSubmit(formType: string): void {
  trackEvent({
    category: 'conversion',
    action: 'contact_form_submit',
    label: formType,
  });
}

export function trackSignupStart(source?: string): void {
  trackEvent({
    category: 'conversion',
    action: 'signup_start',
    label: source,
    metadata: { role: currentWorkflowContext.role, entryPoint: currentWorkflowContext.entryPoint },
  });
}

export function trackSignupComplete(plan?: string): void {
  trackEvent({
    category: 'conversion',
    action: 'signup_complete',
    label: plan,
    metadata: { role: currentWorkflowContext.role },
  });
}

export function trackEvaluationStart(source?: string): void {
  trackEvent({
    category: 'conversion',
    action: 'evaluation_start',
    label: source,
    metadata: { role: currentWorkflowContext.role },
  });
}

export function trackEvaluationComplete(daysUsed: number): void {
  trackEvent({
    category: 'conversion',
    action: 'evaluation_complete',
    value: daysUsed,
    metadata: { role: currentWorkflowContext.role },
  });
}

export function trackSecurityRequest(requestType: string, complianceArea?: string): void {
  trackEvent({
    category: 'trust',
    action: 'security_request',
    label: requestType,
    metadata: { complianceArea },
  });
}

export function trackComplianceBadgeClick(badgeName: string): void {
  trackEvent({
    category: 'trust',
    action: 'compliance_badge_click',
    label: badgeName,
  });
}

export function trackSampleOutputView(outputType: string): void {
  trackEvent({
    category: 'engagement',
    action: 'sample_output_view',
    label: outputType,
  });
}

export function trackOnboardingStep(step: number, stepName: string): void {
  trackEvent({
    category: 'onboarding',
    action: 'onboarding_step',
    value: step,
    label: stepName,
  });
}

export function trackOnboardingComplete(): void {
  trackEvent({
    category: 'onboarding',
    action: 'onboarding_complete',
  });
}

export function setUserProperties(properties: UserProperties): void {
  if (properties.role) {
    currentWorkflowContext.role = properties.role;
  }
  if (import.meta.env.DEV) {
    console.log('[Analytics User Properties]', properties);
  }
}

export function getWorkflowContext(): WorkflowContext {
  return { ...currentWorkflowContext };
}

export function clearWorkflowContext(): void {
  currentWorkflowContext = {};
}

export function initAnalytics(): void {
  sessionStartTime = Date.now();
  if (import.meta.env.DEV) {
    console.log('[Analytics] Initialized in development mode');
  }
}

interface EventSchemaRule {
  category: EventCategory;
  action: EventAction;
  requiredMetadata?: string[];
  optionalMetadata?: string[];
  requiresLabel?: boolean;
  requiresValue?: boolean;
}

const EVENT_SCHEMA_RULES: EventSchemaRule[] = [
  { category: 'workflow', action: 'research_query', requiredMetadata: [], requiresLabel: true },
  { category: 'workflow', action: 'task_card_click', requiredMetadata: ['role', 'expectedModule', 'expectedOutput'], requiresLabel: true },
  { category: 'workflow', action: 'role_select', requiredMetadata: ['source'], requiresLabel: true },
  { category: 'conversion', action: 'cta_click', requiredMetadata: [], optionalMetadata: ['destination', 'ctaLocation', 'role'], requiresLabel: true },
  { category: 'trust', action: 'security_request', optionalMetadata: ['complianceArea', 'framework', 'evidenceTypes'], requiresLabel: true },
  { category: 'trust', action: 'compliance_badge_click', requiresLabel: true },
  { category: 'demo', action: 'demo_step', requiredMetadata: ['stepName'], requiresLabel: true, requiresValue: true },
];

interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validateEvent(event: AnalyticsEvent): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const rule = EVENT_SCHEMA_RULES.find(
    r => r.category === event.category && r.action === event.action
  );

  if (!rule) {
    warnings.push(`No schema rule defined for ${event.category}:${event.action}`);
    return { valid: true, errors, warnings };
  }

  if (rule.requiresLabel && !event.label) {
    errors.push(`Event ${event.category}:${event.action} requires a label`);
  }

  if (rule.requiresValue && event.value === undefined) {
    errors.push(`Event ${event.category}:${event.action} requires a value`);
  }

  if (rule.requiredMetadata && rule.requiredMetadata.length > 0) {
    rule.requiredMetadata.forEach(key => {
      if (!event.metadata || !(key in event.metadata)) {
        errors.push(`Event ${event.category}:${event.action} requires metadata.${key}`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

interface EventLogEntry {
  event: AnalyticsEvent;
  timestamp: number;
  validation: ValidationResult;
}

const eventLog: EventLogEntry[] = [];
const MAX_EVENT_LOG_SIZE = 1000;

export function logEventForQA(event: AnalyticsEvent): void {
  const validation = validateEvent(event);
  const entry: EventLogEntry = {
    event,
    timestamp: Date.now(),
    validation,
  };

  eventLog.push(entry);

  if (eventLog.length > MAX_EVENT_LOG_SIZE) {
    eventLog.shift();
  }

  if (import.meta.env.DEV && !validation.valid) {
    console.warn('[Analytics Validation Failed]', validation.errors, event);
  }
}

export function getEventLog(): EventLogEntry[] {
  return [...eventLog];
}

export function getEventLogSummary(): {
  total: number;
  valid: number;
  invalid: number;
  byCategory: Record<string, number>;
  byAction: Record<string, number>;
  validationErrors: string[];
} {
  const byCategory: Record<string, number> = {};
  const byAction: Record<string, number> = {};
  const validationErrors: string[] = [];
  let valid = 0;
  let invalid = 0;

  eventLog.forEach(entry => {
    const { category, action } = entry.event;

    byCategory[category] = (byCategory[category] || 0) + 1;
    byAction[action] = (byAction[action] || 0) + 1;

    if (entry.validation.valid) {
      valid++;
    } else {
      invalid++;
      validationErrors.push(...entry.validation.errors);
    }
  });

  return {
    total: eventLog.length,
    valid,
    invalid,
    byCategory,
    byAction,
    validationErrors: [...new Set(validationErrors)],
  };
}

export function clearEventLog(): void {
  eventLog.length = 0;
}

interface FunnelStep {
  action: EventAction;
  label?: string;
}

interface FunnelAnalysis {
  steps: { step: FunnelStep; count: number; dropoffRate: number }[];
  conversionRate: number;
  averageTimeToComplete: number | null;
}

export function analyzeFunnel(steps: FunnelStep[]): FunnelAnalysis {
  const stepCounts: number[] = [];

  steps.forEach((step, index) => {
    const matchingEvents = eventLog.filter(
      entry =>
        entry.event.action === step.action &&
        (!step.label || entry.event.label === step.label)
    );
    stepCounts.push(matchingEvents.length);
  });

  const analysisSteps = steps.map((step, index) => {
    const count = stepCounts[index];
    const previousCount = index > 0 ? stepCounts[index - 1] : count;
    const dropoffRate = previousCount > 0 ? (previousCount - count) / previousCount : 0;

    return { step, count, dropoffRate };
  });

  const firstStepCount = stepCounts[0] || 0;
  const lastStepCount = stepCounts[stepCounts.length - 1] || 0;
  const conversionRate = firstStepCount > 0 ? lastStepCount / firstStepCount : 0;

  const completedFunnels = eventLog.filter(
    entry =>
      entry.event.action === steps[steps.length - 1].action &&
      (!steps[steps.length - 1].label || entry.event.label === steps[steps.length - 1].label)
  );

  let averageTimeToComplete: number | null = null;
  if (completedFunnels.length > 0) {
    const times = completedFunnels.map(entry => {
      const startEvent = eventLog.find(
        e =>
          e.event.action === steps[0].action &&
          e.timestamp < entry.timestamp &&
          e.event.metadata?.workflowContext
      );
      return startEvent ? entry.timestamp - startEvent.timestamp : null;
    }).filter((t): t is number => t !== null);

    if (times.length > 0) {
      averageTimeToComplete = times.reduce((a, b) => a + b, 0) / times.length;
    }
  }

  return {
    steps: analysisSteps,
    conversionRate,
    averageTimeToComplete,
  };
}

export function exportAnalyticsReport(): string {
  const summary = getEventLogSummary();
  const report = {
    generatedAt: new Date().toISOString(),
    sessionDuration: Date.now() - sessionStartTime,
    summary,
    recentEvents: eventLog.slice(-50),
  };

  return JSON.stringify(report, null, 2);
}
