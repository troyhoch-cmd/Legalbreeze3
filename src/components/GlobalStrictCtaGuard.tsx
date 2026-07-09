import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const GUARD_ID = 'global-cta-more-options-guard';

const MARKETING_ROUTES = [
  '/',
  '/product',
  '/features',
  '/pricing',
  '/solutions',
  '/integrations',
  '/about',
  '/contact',
  '/security',
  '/trust-center',
  '/ethical-ai',
  '/guided-evaluation',
  '/demo',
];

function isMarketingRoute(pathname: string): boolean {
  if (MARKETING_ROUTES.includes(pathname)) return true;
  return MARKETING_ROUTES.some((route) =>
    route !== '/' && pathname.startsWith(route + '/')
  );
}

function findBestInsertionPoint(primary: HTMLElement): { target: Element; position: InsertPosition } {
  const parent = primary.parentElement;
  if (!parent) return { target: primary, position: 'afterend' };

  const parentStyle = window.getComputedStyle(parent);
  const isFlexRow = parentStyle.display === 'flex' &&
    (parentStyle.flexDirection === 'row' || parentStyle.flexDirection === 'row-reverse');

  const isNarrowViewport = window.innerWidth < 640;

  if (isFlexRow && isNarrowViewport) {
    return { target: parent, position: 'afterend' };
  }

  if (isFlexRow) {
    const grandparent = parent.parentElement;
    if (grandparent) {
      const gpStyle = window.getComputedStyle(grandparent);
      if (gpStyle.display === 'flex' || gpStyle.display === 'grid') {
        return { target: parent, position: 'afterend' };
      }
    }
  }

  return { target: primary, position: 'afterend' };
}

export default function GlobalStrictCtaGuard() {
  const location = useLocation();

  useEffect(() => {
    const cleanup = () => {
      document.querySelectorAll(`[data-guard-id="${GUARD_ID}"]`).forEach((n) => n.remove());
      document.querySelectorAll('[data-hidden-secondary-cta]').forEach((el) => {
        el.removeAttribute('data-hidden-secondary-cta');
        el.removeAttribute('hidden');
        el.removeAttribute('aria-hidden');
        el.removeAttribute('tabindex');
        (el as HTMLElement).style.display = '';
      });
    };

    if (!isMarketingRoute(location.pathname)) {
      cleanup();
      return;
    }

    const run = () => {
      cleanup();

      const ctas = Array.from(
        document.querySelectorAll<HTMLElement>('[data-cta="primary"], .btn-primary')
      ).filter((el) => {
        const r = el.getBoundingClientRect();
        const visible = r.width > 0 && r.height > 0;
        const aboveFold = r.top >= 0 && r.top < window.innerHeight * 0.9;
        return visible && aboveFold;
      });

      if (ctas.length <= 1) return;

      const primary = ctas[0];
      const hidden = ctas.slice(1);

      hidden.forEach((el, idx) => {
        el.setAttribute('data-hidden-secondary-cta', 'true');
        el.setAttribute('hidden', 'true');
        el.setAttribute('aria-hidden', 'true');
        el.setAttribute('tabindex', '-1');
        if (!el.id) el.id = `secondary-cta-${idx}-${Math.random().toString(36).slice(2, 8)}`;
      });

      const wrap = document.createElement('div');
      wrap.setAttribute('data-guard-id', GUARD_ID);
      wrap.className = 'cta-more-wrap';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cta-more-btn';
      btn.textContent = 'More options';

      const panel = document.createElement('div');
      panel.className = 'cta-more-panel';
      panel.hidden = true;

      const panelId = `cta-more-panel-${Math.random().toString(36).slice(2, 8)}`;
      panel.id = panelId;
      btn.setAttribute('aria-controls', panelId);
      btn.setAttribute('aria-expanded', 'false');

      hidden.forEach((el) => {
        el.removeAttribute('hidden');
        el.removeAttribute('aria-hidden');
        el.removeAttribute('tabindex');
        el.style.display = '';
        el.classList.add('cta-secondary-revealed');

        const row = document.createElement('div');
        row.className = 'cta-more-row';
        row.appendChild(el);
        panel.appendChild(row);
      });

      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
        btn.textContent = isOpen ? 'More options' : 'Fewer options';
      });

      wrap.appendChild(btn);
      wrap.appendChild(panel);

      const { target, position } = findBestInsertionPoint(primary);
      target.insertAdjacentElement(position, wrap);
    };

    const id = window.requestAnimationFrame(run);
    return () => window.cancelAnimationFrame(id);
  }, [location.pathname]);

  return null;
}
