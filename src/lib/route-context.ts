import { useEffect, useCallback, useMemo } from 'react';
import { useSearchParams, useLocation, useNavigate } from 'react-router-dom';

const STORAGE_KEY = 'legalbreeze_workflow_context';
const CONTEXT_EXPIRY_MS = 30 * 60 * 1000;

export interface WorkflowRouteContext {
  role?: string;
  task?: string;
  module?: string;
  entryPoint?: string;
  prefillData?: Record<string, string>;
  timestamp?: number;
}

interface StoredContext extends WorkflowRouteContext {
  expiresAt: number;
}

const ALLOWED_CONTEXT_PARAMS = ['role', 'task', 'module', 'entryPoint'] as const;

export function encodeContextToParams(context: WorkflowRouteContext): URLSearchParams {
  const params = new URLSearchParams();

  ALLOWED_CONTEXT_PARAMS.forEach(key => {
    const value = context[key];
    if (value) {
      params.set(key, value);
    }
  });

  if (context.prefillData) {
    Object.entries(context.prefillData).forEach(([key, value]) => {
      params.set(`prefill_${key}`, value);
    });
  }

  return params;
}

export function decodeContextFromParams(params: URLSearchParams): WorkflowRouteContext {
  const context: WorkflowRouteContext = {};

  ALLOWED_CONTEXT_PARAMS.forEach(key => {
    const value = params.get(key);
    if (value) {
      context[key] = value;
    }
  });

  const prefillData: Record<string, string> = {};
  params.forEach((value, key) => {
    if (key.startsWith('prefill_')) {
      const prefillKey = key.replace('prefill_', '');
      prefillData[prefillKey] = value;
    }
  });

  if (Object.keys(prefillData).length > 0) {
    context.prefillData = prefillData;
  }

  return context;
}

export function saveContextToStorage(context: WorkflowRouteContext): void {
  try {
    const storedContext: StoredContext = {
      ...context,
      expiresAt: Date.now() + CONTEXT_EXPIRY_MS,
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(storedContext));
  } catch {
  }
}

export function loadContextFromStorage(): WorkflowRouteContext | null {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const context: StoredContext = JSON.parse(stored);

    if (Date.now() > context.expiresAt) {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }

    const { expiresAt, ...workflowContext } = context;
    return workflowContext;
  } catch {
    return null;
  }
}

export function clearStoredContext(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
  }
}

export function useWorkflowContext() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const contextFromParams = useMemo(() => {
    return decodeContextFromParams(searchParams);
  }, [searchParams]);

  const contextFromStorage = useMemo(() => {
    return loadContextFromStorage();
  }, []);

  const mergedContext = useMemo((): WorkflowRouteContext => {
    const hasParamContext = Object.keys(contextFromParams).length > 0;

    if (hasParamContext) {
      saveContextToStorage(contextFromParams);
      return contextFromParams;
    }

    return contextFromStorage || {};
  }, [contextFromParams, contextFromStorage]);

  const updateContext = useCallback((updates: Partial<WorkflowRouteContext>, options?: { replaceHistory?: boolean }) => {
    const newContext = { ...mergedContext, ...updates, timestamp: Date.now() };

    saveContextToStorage(newContext);

    const newParams = encodeContextToParams(newContext);

    searchParams.forEach((value, key) => {
      if (!ALLOWED_CONTEXT_PARAMS.includes(key as typeof ALLOWED_CONTEXT_PARAMS[number]) && !key.startsWith('prefill_')) {
        newParams.set(key, value);
      }
    });

    setSearchParams(newParams, { replace: options?.replaceHistory });
  }, [mergedContext, searchParams, setSearchParams]);

  const clearContext = useCallback(() => {
    clearStoredContext();

    const newParams = new URLSearchParams();
    searchParams.forEach((value, key) => {
      if (!ALLOWED_CONTEXT_PARAMS.includes(key as typeof ALLOWED_CONTEXT_PARAMS[number]) && !key.startsWith('prefill_')) {
        newParams.set(key, value);
      }
    });

    setSearchParams(newParams, { replace: true });
  }, [searchParams, setSearchParams]);

  const navigateWithContext = useCallback((
    to: string,
    context?: WorkflowRouteContext,
    options?: { replace?: boolean }
  ) => {
    const contextToUse = context || mergedContext;

    if (Object.keys(contextToUse).length > 0) {
      saveContextToStorage({ ...contextToUse, timestamp: Date.now() });
    }

    const params = encodeContextToParams(contextToUse);
    const queryString = params.toString();
    const fullPath = queryString ? `${to}?${queryString}` : to;

    navigate(fullPath, { replace: options?.replace });
  }, [mergedContext, navigate]);

  return {
    context: mergedContext,
    updateContext,
    clearContext,
    navigateWithContext,
    hasContext: Object.keys(mergedContext).length > 0,
  };
}

export function useContextRestoration(onRestore?: (context: WorkflowRouteContext) => void) {
  const { context, hasContext } = useWorkflowContext();

  useEffect(() => {
    if (hasContext && onRestore) {
      onRestore(context);
    }
  }, []);
}

export function buildContextualLink(basePath: string, context: WorkflowRouteContext): string {
  const params = encodeContextToParams(context);
  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

export function useDeepLinkHandler(handlers: Record<string, (context: WorkflowRouteContext) => void>) {
  const { context } = useWorkflowContext();
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;

    Object.entries(handlers).forEach(([pattern, handler]) => {
      if (path.includes(pattern) || path.match(new RegExp(pattern))) {
        handler(context);
      }
    });
  }, [location.pathname]);
}
