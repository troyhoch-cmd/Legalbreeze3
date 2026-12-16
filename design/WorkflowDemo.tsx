import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import redlineSample from './samples/redline.json';
import memoSample from './samples/memo.json';

type Redline = {
  workflow: 'redline';
  edits: { original: string; replacement: string; reason: string; start: number }[];
  revisedText: string;
};

type Memo = {
  workflow: 'memo';
  question: string;
  sections: { heading: string; analysis: string; sourceIds: number[] }[];
  sources: { id: number; label: string; text: string }[];
  openQuestions: string[];
};

export default function WorkflowDemo({ workflow }: { workflow: 'redline' | 'memo' }) {
  const [result, setResult] = useState<Redline | Memo>();
  const isRedline = workflow === 'redline';

  function runSample() {
    setResult(isRedline
      ? { ...redlineSample, workflow: 'redline' }
      : { ...memoSample, workflow: 'memo' });
  }

  return (
    <section className="design-service">
      <div className="editorial-wrap">
        <p className="editorial-label">Sample workflow</p>
        <h1>{isRedline ? 'Contract redline' : 'Research memo'}</h1>
        <p>{isRedline
          ? 'Compare a vendor liability clause with a proposed mutual cap.'
          : 'See a memo on non-renewal notice grounded in two excerpts from a sample agreement.'}</p>
        <div className="editorial-actions">
          <button className="editorial-button" onClick={runSample} type="button">
            {isRedline ? 'Run sample redline' : 'Generate sample memo'}
          </button>
          <Link className="editorial-text-link" to={isRedline ? '/demo/research' : '/demo/redline'}>
            {isRedline ? 'Try the research memo' : 'Try the contract redline'} <ArrowRight size={16} />
          </Link>
        </div>

        <div aria-live="polite">
          {result?.workflow === 'redline' && (
            <article className="workflow-document" aria-label="Sample redline">
              <h2>Suggested changes</h2>
              {result.edits.map((edit) => (
                <section className="workflow-edit" key={edit.start}>
                  <div><h3>Original wording</h3><del>{edit.original}</del></div>
                  <div><h3>Proposed wording</h3><ins>{edit.replacement || 'Delete this clause.'}</ins></div>
                  <p>{edit.reason}</p>
                </section>
              ))}
              <h3>Revised excerpt</h3>
              <p>{result.revisedText}</p>
            </article>
          )}

          {result?.workflow === 'memo' && (
            <article className="workflow-document" aria-label="Sample research memo">
              <h2>Non-renewal notice</h2>
              <p>{result.question}</p>
              {result.sections.map((section, index) => (
                <section key={index}>
                  <h3>{section.heading}</h3>
                  <p>{section.analysis}</p>
                  <p className="workflow-citations" aria-label="Sources">
                    {section.sourceIds.map((id) => <a key={id} href={`#memo-source-${id}`}>Source {id}</a>)}
                  </p>
                </section>
              ))}
              <section>
                <h3>Questions to confirm</h3>
                <ul>{result.openQuestions.map((question) => <li key={question}>{question}</li>)}</ul>
              </section>
              <section>
                <h3>Source excerpts</h3>
                {result.sources.map((source) => (
                  <blockquote key={source.id} id={`memo-source-${source.id}`}>
                    <cite>{source.id}. {source.label}</cite>
                    <p>{source.text}</p>
                  </blockquote>
                ))}
              </section>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
