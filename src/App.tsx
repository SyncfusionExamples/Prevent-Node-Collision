import { useCallback, useEffect, useRef, useState } from 'react';
import { ButtonComponent, RadioButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
  DiagramComponent,
  Inject,
  SelectorConstraints,
  SnapConstraints,
  UndoRedo,
  type IDraggingEventArgs,
  type NodeModel,
  type NodeOverlapMode,
} from '@syncfusion/ej2-react-diagrams';
import { createFloorPlan, FLOOR, ITEM_NAMES } from './floorPlan';
import './App.css';

const MODES: { value: NodeOverlapMode; description: string }[] = [
  { value: 'None', description: 'Items can be placed on top of each other.' },
  { value: 'Restrict', description: 'An item stops at the nearest free position while you drag it.' },
  { value: 'Revert', description: 'An item dropped on another one goes back to where it started.' },
];

const pageSettings = {
  ...FLOOR,
  boundaryConstraints: 'Page' as const,
  background: { color: '#FFFFFF' },
};
const snapSettings = { constraints: SnapConstraints.None };
const selectedItems = {
  constraints: SelectorConstraints.All & ~(SelectorConstraints.ResizeAll | SelectorConstraints.Rotate),
};

/** Returns the pairs of items that overlap. Edges that only touch are not an overlap. */
function findOverlaps(diagram: DiagramComponent): string[] {
  const items = Object.keys(ITEM_NAMES).map((id) => ({
    name: ITEM_NAMES[id],
    bounds: (diagram.getObject(id) as NodeModel).wrapper!.bounds,
  }));
  return items.flatMap((a, index) =>
    items
      .slice(index + 1)
      .filter(({ bounds: b }) =>
        Math.min(a.bounds.right, b.right) - Math.max(a.bounds.left, b.left) > 0.05 &&
        Math.min(a.bounds.bottom, b.bottom) - Math.max(a.bounds.top, b.top) > 0.05)
      .map((b) => `${a.name} and ${b.name}`),
  );
}

export default function App() {
  const diagramRef = useRef<DiagramComponent | null>(null);
  const [mode, setMode] = useState<NodeOverlapMode>('Restrict');
  const [plan, setPlan] = useState(() => ({ version: 0, nodes: createFloorPlan() }));
  const [overlaps, setOverlaps] = useState<string[]>([]);
  const [reverted, setReverted] = useState(false);

  const fitFloor = useCallback(() => {
    // Without the reset, a new zoom is not drawn when the scroll offset stays the same (seen in 36.1.32).
    diagramRef.current?.reset();
    diagramRef.current?.fitToPage({
      mode: 'Page',
      region: 'PageSettings',
      canZoomIn: true,
      margin: { left: 12, right: 12, top: 12, bottom: 12 },
    });
  }, []);

  useEffect(() => {
    // The diagram updates its own size 300 ms after the window is resized, so fit the floor after that.
    let timer = 0;
    const onResize = () => {
      clearTimeout(timer);
      timer = window.setTimeout(fitFloor, 350);
    };
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, [fitFloor]);

  // The positions are final only after the event is completed.
  const checkOverlaps = useCallback(() => {
    setTimeout(() => {
      if (diagramRef.current) {
        setOverlaps(findOverlaps(diagramRef.current));
      }
    });
  }, []);

  const onPositionChange = useCallback((args: IDraggingEventArgs) => {
    if (args.state === 'Start') {
      setReverted(false);
    } else if (args.state === 'Completed') {
      // A reverted drag is completed with the same old and new position.
      setReverted(
        diagramRef.current?.nodeOverlapMode === 'Revert' &&
        args.oldValue.offsetX === args.newValue.offsetX &&
        args.oldValue.offsetY === args.newValue.offsetY,
      );
      checkOverlaps();
    }
  }, [checkOverlaps]);

  const reset = () => {
    setPlan(({ version }) => ({ version: version + 1, nodes: createFloorPlan() }));
    setOverlaps([]);
    setReverted(false);
  };

  return (
    <main className="planner">
      <header>
        <h1>Prevent Node Collision</h1>
        <p>
          Arrange desks and furniture on an office floor. Drag an item towards another one,
          or select it and use the arrow keys.
        </p>
      </header>

      <div className="workspace">
        <section className="floor" aria-label="Office floor plan">
          <DiagramComponent
            key={plan.version}
            id="floor-plan"
            ref={diagramRef}
            width="100%"
            height="100%"
            nodes={plan.nodes}
            nodeOverlapMode={mode}
            pageSettings={pageSettings}
            snapSettings={snapSettings}
            selectedItems={selectedItems}
            created={fitFloor}
            positionChange={onPositionChange}
            historyChange={checkOverlaps}
          >
            <Inject services={[UndoRedo]} />
          </DiagramComponent>
        </section>

        <aside className="panel">
          <fieldset>
            <legend>Node overlap mode</legend>
            {MODES.map(({ value, description }) => (
              <div className="mode" key={value}>
                <RadioButtonComponent
                  name="overlap-mode"
                  label={value}
                  value={value}
                  checked={mode === value}
                  change={() => { setMode(value); setReverted(false); }}
                />
                <p>{description}</p>
              </div>
            ))}
          </fieldset>

          <div className="actions">
            <ButtonComponent onClick={() => { setReverted(false); diagramRef.current?.undo(); }}>Undo</ButtonComponent>
            <ButtonComponent onClick={() => { setReverted(false); diagramRef.current?.redo(); }}>Redo</ButtonComponent>
            <ButtonComponent onClick={reset}>Reset layout</ButtonComponent>
          </div>

          <div className={overlaps.length ? 'status has-overlap' : 'status'} role="status">
            <strong>
              {overlaps.length === 0 ? 'No overlaps' : `Overlaps: ${overlaps.length}`}
            </strong>
            {overlaps.map((pair) => <span key={pair}>{pair}</span>)}
            {reverted && <span>The item was returned to its starting position.</span>}
          </div>
        </aside>
      </div>
    </main>
  );
}
