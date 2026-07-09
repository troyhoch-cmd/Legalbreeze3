import { useEffect, useRef, useCallback } from 'react';

const FOCUSABLE_SELECTORS = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function announceToScreenReader(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', priority);
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  document.body.appendChild(announcement);
  setTimeout(() => announcement.remove(), 1000);
}

export function useFocusTrap(
  isActive: boolean,
  containerRef: React.RefObject<HTMLElement | null>,
  options?: {
    onEscape?: () => void;
    initialFocusSelector?: string;
    returnFocusOnDeactivate?: boolean;
  }
) {
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const { onEscape, initialFocusSelector, returnFocusOnDeactivate = true } = options || {};

  useEffect(() => {
    if (!isActive) return;

    previousActiveElement.current = document.activeElement as HTMLElement;

    const container = containerRef.current;
    if (!container) return;

    const focusableElements = container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS);
    const firstElement = focusableElements[0];

    requestAnimationFrame(() => {
      let initialFocus: HTMLElement | null = null;

      if (initialFocusSelector) {
        initialFocus = container.querySelector<HTMLElement>(initialFocusSelector);
      }

      if (!initialFocus) {
        initialFocus = container.querySelector<HTMLElement>('[data-autofocus], h2, h3');
      }

      (initialFocus || firstElement)?.focus();
    });

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onEscape?.();
        return;
      }

      if (e.key !== 'Tab') return;

      const currentFocusables = container!.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS);
      const first = currentFocusables[0];
      const last = currentFocusables[currentFocusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (returnFocusOnDeactivate) {
        previousActiveElement.current?.focus();
      }
    };
  }, [isActive, containerRef, onEscape, initialFocusSelector, returnFocusOnDeactivate]);

  return { previousActiveElement };
}

export function useFocusReturn(triggerRef: React.RefObject<HTMLElement | null>) {
  return useCallback(() => {
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, [triggerRef]);
}

export function useRovingTabIndex(
  containerRef: React.RefObject<HTMLElement | null>,
  itemSelector: string,
  options?: {
    orientation?: 'horizontal' | 'vertical' | 'both';
    loop?: boolean;
    onSelect?: (element: HTMLElement, index: number) => void;
  }
) {
  const { orientation = 'horizontal', loop = true, onSelect } = options || {};

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    const container = containerRef.current;
    if (!container) return;

    const items = Array.from(container.querySelectorAll<HTMLElement>(itemSelector));
    const currentIndex = items.findIndex(item => item === document.activeElement);
    if (currentIndex === -1) return;

    let nextIndex = currentIndex;
    const isHorizontal = orientation === 'horizontal' || orientation === 'both';
    const isVertical = orientation === 'vertical' || orientation === 'both';

    if ((e.key === 'ArrowRight' && isHorizontal) || (e.key === 'ArrowDown' && isVertical)) {
      e.preventDefault();
      nextIndex = loop ? (currentIndex + 1) % items.length : Math.min(currentIndex + 1, items.length - 1);
    } else if ((e.key === 'ArrowLeft' && isHorizontal) || (e.key === 'ArrowUp' && isVertical)) {
      e.preventDefault();
      nextIndex = loop ? (currentIndex - 1 + items.length) % items.length : Math.max(currentIndex - 1, 0);
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIndex = items.length - 1;
    }

    if (nextIndex !== currentIndex) {
      items[nextIndex]?.focus();
      onSelect?.(items[nextIndex], nextIndex);
    }
  }, [containerRef, itemSelector, orientation, loop, onSelect]);

  return { handleKeyDown };
}

export function getContrastRatio(foreground: string, background: string): number {
  const getLuminance = (hex: string): number => {
    const rgb = hex.replace('#', '').match(/.{2}/g)?.map(x => {
      const val = parseInt(x, 16) / 255;
      return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
    }) || [0, 0, 0];
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };

  const l1 = getLuminance(foreground);
  const l2 = getLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function meetsWCAGAA(contrastRatio: number, isLargeText: boolean = false): boolean {
  return isLargeText ? contrastRatio >= 3 : contrastRatio >= 4.5;
}

export function meetsWCAGAAA(contrastRatio: number, isLargeText: boolean = false): boolean {
  return isLargeText ? contrastRatio >= 4.5 : contrastRatio >= 7;
}

export interface AccessibilityCheckResult {
  passed: boolean;
  issues: string[];
  warnings: string[];
}

export function checkModalAccessibility(modalElement: HTMLElement): AccessibilityCheckResult {
  const issues: string[] = [];
  const warnings: string[] = [];

  if (!modalElement.hasAttribute('role') || modalElement.getAttribute('role') !== 'dialog') {
    issues.push('Modal should have role="dialog"');
  }

  if (!modalElement.hasAttribute('aria-modal') || modalElement.getAttribute('aria-modal') !== 'true') {
    issues.push('Modal should have aria-modal="true"');
  }

  const hasLabelledBy = modalElement.hasAttribute('aria-labelledby');
  const hasLabel = modalElement.hasAttribute('aria-label');
  if (!hasLabelledBy && !hasLabel) {
    issues.push('Modal should have aria-labelledby or aria-label');
  }

  const focusableElements = modalElement.querySelectorAll(FOCUSABLE_SELECTORS);
  if (focusableElements.length === 0) {
    warnings.push('Modal has no focusable elements');
  }

  const closeButton = modalElement.querySelector('[aria-label*="close" i], [aria-label*="dismiss" i]');
  if (!closeButton) {
    warnings.push('Modal should have an accessible close button');
  }

  return {
    passed: issues.length === 0,
    issues,
    warnings,
  };
}

export function checkFormAccessibility(formElement: HTMLElement): AccessibilityCheckResult {
  const issues: string[] = [];
  const warnings: string[] = [];

  const inputs = formElement.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
    'input, textarea, select'
  );

  inputs.forEach((input, index) => {
    const id = input.id;
    const name = input.name || `input-${index}`;

    if (!id) {
      issues.push(`Input "${name}" should have an id attribute`);
      return;
    }

    const label = formElement.querySelector(`label[for="${id}"]`);
    const ariaLabel = input.getAttribute('aria-label');
    const ariaLabelledBy = input.getAttribute('aria-labelledby');

    if (!label && !ariaLabel && !ariaLabelledBy) {
      issues.push(`Input "${name}" has no associated label`);
    }

    if (input.hasAttribute('required') && !input.hasAttribute('aria-required')) {
      warnings.push(`Required input "${name}" should have aria-required="true"`);
    }
  });

  return {
    passed: issues.length === 0,
    issues,
    warnings,
  };
}

export const MIN_TOUCH_TARGET_SIZE = 44;

export function checkTouchTargetSize(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  return rect.width >= MIN_TOUCH_TARGET_SIZE && rect.height >= MIN_TOUCH_TARGET_SIZE;
}
