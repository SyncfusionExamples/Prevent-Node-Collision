import { useEffect, useRef, useState } from 'react';
import {
  DiagramComponent,
  type NodeModel,
} from '@syncfusion/ej2-react-diagrams';
import './App.css';

type OverlapMode = 'None' | 'Revert' | 'Restrict';
type ExampleTab = 'individual' | 'groups';

const individualNodes: NodeModel[] = [
  {
    id: 'moving-node',
    offsetX: 310,
    offsetY: 235,
    width: 150,
    height: 82,
    style: { fill: '#E8F1FF', strokeColor: '#3674D9', strokeWidth: 2 },
    annotations: [{ content: 'Drag me', style: { color: '#183B70', bold: true } }],
  },
  {
    id: 'obstacle-node',
    offsetX: 550,
    offsetY: 235,
    width: 150,
    height: 82,
    style: { fill: '#F3F4F6', strokeColor: '#697586', strokeWidth: 2 },
    annotations: [{ content: 'Stationary node', style: { color: '#344054', bold: true } }],
  },
];

const groupNodes: NodeModel[] = [
  {
    id: 'group-one',
    children: ['group-one-a', 'group-one-b'],
    padding: { left: 18, right: 18, top: 18, bottom: 18 },
    style: { fill: '#F7FAFF', strokeColor: '#3674D9', strokeWidth: 2 },
  },
  {
    id: 'group-one-a',
    offsetX: 280,
    offsetY: 220,
    width: 112,
    height: 64,
    style: { fill: '#E8F1FF', strokeColor: '#3674D9', strokeWidth: 1.5 },
    annotations: [{ content: 'Group A · 1', style: { color: '#183B70' } }],
  },
  {
    id: 'group-one-b',
    offsetX: 280,
    offsetY: 310,
    width: 112,
    height: 64,
    style: { fill: '#E8F1FF', strokeColor: '#3674D9', strokeWidth: 1.5 },
    annotations: [{ content: 'Group A · 2', style: { color: '#183B70' } }],
  },
  {
    id: 'group-two',
    children: ['group-two-a', 'group-two-b'],
    padding: { left: 18, right: 18, top: 18, bottom: 18 },
    style: { fill: '#FFFAF2', strokeColor: '#D58A16', strokeWidth: 2 },
  },
  {
    id: 'group-two-a',
    offsetX: 570,
    offsetY: 220,
    width: 112,
    height: 64,
    style: { fill: '#FFF1D6', strokeColor: '#D58A16', strokeWidth: 1.5 },
    annotations: [{ content: 'Group B · 1', style: { color: '#70420A' } }],
  },
  {
    id: 'group-two-b',
    offsetX: 570,
    offsetY: 310,
    width: 112,
    height: 64,
    style: { fill: '#FFF1D6', strokeColor: '#D58A16', strokeWidth: 1.5 },
    annotations: [{ content: 'Group B · 2', style: { color: '#70420A' } }],
  },
];

const modeDescriptions: Record<OverlapMode, string> = {
  None: 'Nodes can overlap. This is the default drag behavior.',
  Revert: 'A node returns to its starting position if dropped on another node.',
  Restrict: 'A node stops at the edge of another node while you drag.',
};

export default function App() {
  const diagramRef = useRef<DiagramComponent | null>(null);
  const [activeTab, setActiveTab] = useState<ExampleTab>('individual');
  const [mode, setMode] = useState<OverlapMode>('None');
  const nodes = activeTab === 'individual' ? individualNodes : groupNodes;

  useEffect(() => {
    const diagram = diagramRef.current;
    if (diagram) {
      diagram.nodeOverlapMode = mode;
      diagram.dataBind();
    }
  }, [mode, activeTab]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark" aria-hidden="true">D</div>
        <div>
          <p className="eyebrow">INTERACTION DEMO</p>
          <h1>Node overlap prevention</h1>
        </div>
        <span className="feature-badge">Diagram</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">KEEP YOUR DIAGRAMS CLEAR</p>
          <h2 id="page-title">Control how nodes meet</h2>
          <p className="intro-copy">
            Drag a node toward another to explore overlap behavior. Switch modes
            at any time, or try moving grouped nodes together.
          </p>
        </div>
        <div className="mode-control">
          <label htmlFor="overlap-mode">Node overlap mode</label>
          <select
            id="overlap-mode"
            value={mode}
            onChange={(event) => setMode(event.target.value as OverlapMode)}
          >
            <option value="None">None</option>
            <option value="Revert">Revert</option>
            <option value="Restrict">Restrict</option>
          </select>
        </div>
      </section>

      <section className="demo-card" aria-label="Interactive diagram examples">
        <div className="demo-toolbar">
          <div className="tabs" role="tablist" aria-label="Diagram example">
            <button
              className={`tab${activeTab === 'individual' ? ' active' : ''}`}
              id="individual-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === 'individual'}
              aria-controls="diagram-panel"
              onClick={() => setActiveTab('individual')}
            >
              Individual nodes
            </button>
            <button
              className={`tab${activeTab === 'groups' ? ' active' : ''}`}
              id="groups-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === 'groups'}
              aria-controls="diagram-panel"
              onClick={() => setActiveTab('groups')}
            >
              Grouped nodes
            </button>
          </div>
          <span className="mode-indicator"><i /> Mode: {mode}</span>
        </div>

        <div
          className="diagram-panel"
          id="diagram-panel"
          role="tabpanel"
          aria-labelledby={activeTab === 'individual' ? 'individual-tab' : 'groups-tab'}
        >
          <DiagramComponent
            key={activeTab}
            id={`overlap-diagram-${activeTab}`}
            ref={diagramRef}
            width="100%"
            height="100%"
            nodes={nodes}
            nodeOverlapMode={mode}
          />
        </div>

        <footer className="demo-footer">
          <span className="drag-icon" aria-hidden="true">↔</span>
          <p>{modeDescriptions[mode]}</p>
          <span className="interaction-hint">Click and drag a node</span>
        </footer>
      </section>

      <p className="page-note">
        Overlap prevention applies to interactive dragging. Nodes may still overlap
        when created, loaded, or repositioned programmatically.
      </p>
    </main>
  );
}
