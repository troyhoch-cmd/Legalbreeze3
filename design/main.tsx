import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PublicSite from '../src/PublicSite';
import ContractDemoPage from '../src/pages/demo/ContractDemoPage';
import WorkflowDemo from './WorkflowDemo';
import '../src/index.css';
import '../src/editorial.css';

function renderServicePage(title: string) {
  return (
    <section className="design-service">
      <div className="editorial-wrap">
        <p className="editorial-label">Design preview</p>
        <h1>{title}</h1>
        <p>This workflow connects to your LegalBreeze development application.</p>
        <a className="editorial-button" href="https://dev.legalbreeze.com/">
          Open LegalBreeze dev <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <PublicSite contractDemo={<ContractDemoPage redlineDemoHref="/demo/redline" />}>
        <Route path="/login" element={renderServicePage('Sign in')} />
        <Route path="/signup" element={renderServicePage('Create an account')} />
        <Route path="/demo/redline" element={<WorkflowDemo key="redline" workflow="redline" />} />
        <Route path="/demo/research" element={<WorkflowDemo key="memo" workflow="memo" />} />
        <Route path="*" element={renderServicePage('Open the development application')} />
      </PublicSite>
    </BrowserRouter>
  </StrictMode>,
);
