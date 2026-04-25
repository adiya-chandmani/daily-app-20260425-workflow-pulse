import { useMemo, useState } from 'react';
import { blueprintTemplates, trendCandidates } from './data';

const templateEntries = Object.entries(blueprintTemplates);

function App() {
  const [selectedTemplateKey, setSelectedTemplateKey] = useState(templateEntries[0][0]);
  const [selectedTrend, setSelectedTrend] = useState(trendCandidates[0].name);

  const workflow = blueprintTemplates[selectedTemplateKey];

  const exportPayload = useMemo(
    () => ({
      trend: selectedTrend,
      workflow: {
        title: workflow.title,
        trigger: workflow.trigger,
        steps: workflow.steps,
        risks: workflow.risks,
        metrics: workflow.metrics
      },
      scopeCuts: ['No real integrations', 'No user auth', 'No background agents', 'No database persistence']
    }),
    [selectedTrend, workflow]
  );

  return (
    <main className="app-shell">
      <section className="hero card">
        <p className="eyebrow">Workflow Pulse</p>
        <h1>Turn the AI workflow automation trend into a one-day product spec.</h1>
        <p className="subtle">
          Pick the strongest trend, generate a compact workflow blueprint, and export a build-ready JSON handoff.
        </p>
      </section>

      <section className="grid two-up">
        <article className="card">
          <div className="section-header">
            <h2>Trend shortlist</h2>
            <span>Filtered for real signal + buildability</span>
          </div>
          <div className="stack">
            {trendCandidates.map((trend) => {
              const active = trend.name === selectedTrend;
              return (
                <button
                  key={trend.name}
                  type="button"
                  className={`trend-card ${active ? 'active' : ''}`}
                  onClick={() => setSelectedTrend(trend.name)}
                >
                  <div className="trend-head">
                    <strong>{trend.name}</strong>
                    <span>{trend.sources.length} sources</span>
                  </div>
                  <p>{trend.whyNow}</p>
                  <small>{trend.engagement}</small>
                </button>
              );
            })}
          </div>
        </article>

        <article className="card">
          <div className="section-header">
            <h2>Why this one wins</h2>
            <span>Chosen trend: {selectedTrend}</span>
          </div>
          <ul className="bullet-list">
            <li>Repeated across multiple fresh sources, not just one launch page</li>
            <li>Specific enough for a useful MVP, unlike generic “AI coding agents”</li>
            <li>Avoids API-heavy or media-heavy build risk for a same-day project</li>
          </ul>
          <div className="note-box">
            <strong>App goal</strong>
            <p>Help solo builders scope an AI workflow idea into a credible mini-product in minutes.</p>
          </div>
        </article>
      </section>

      <section className="grid two-up">
        <article className="card">
          <div className="section-header">
            <h2>Workflow blueprint</h2>
            <span>Feature 1 → 2</span>
          </div>
          <div className="chip-row">
            {templateEntries.map(([key, template]) => (
              <button
                key={key}
                type="button"
                className={`chip ${selectedTemplateKey === key ? 'active' : ''}`}
                onClick={() => setSelectedTemplateKey(key)}
              >
                {template.title}
              </button>
            ))}
          </div>
          <div className="workflow-box">
            <h3>{workflow.title}</h3>
            <p><strong>Trigger:</strong> {workflow.trigger}</p>
            <ol>
              {workflow.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </article>

        <article className="card">
          <div className="section-header">
            <h2>Risk + metrics</h2>
            <span>Feature 3</span>
          </div>
          <div className="columns">
            <div>
              <h3>Risks</h3>
              <ul className="bullet-list">
                {workflow.risks.map((risk) => (
                  <li key={risk}>{risk}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Metrics</h3>
              <ul className="bullet-list">
                {workflow.metrics.map((metric) => (
                  <li key={metric}>{metric}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </section>

      <section className="card">
        <div className="section-header">
          <h2>JSON export</h2>
          <span>Ready for a README, ticket, or prompt handoff</span>
        </div>
        <pre className="export-box">{JSON.stringify(exportPayload, null, 2)}</pre>
      </section>
    </main>
  );
}

export default App;
