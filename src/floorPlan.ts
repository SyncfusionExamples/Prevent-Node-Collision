import { NodeConstraints, type NodeModel } from '@syncfusion/ej2-react-diagrams';

/** Size of the office floor, used as the diagram page. */
export const FLOOR = { width: 960, height: 540 };

/** Name of every item that can be placed on the floor. Group children are not listed. */
export const ITEM_NAMES: Record<string, string> = {
  deskPriya: "Priya's desk",
  deskMarcus: "Marcus's desk",
  deskElena: "Elena's desk",
  printer: 'Printer',
  column: 'Column',
  meetingTable: 'Meeting table',
  lounge: 'Lounge',
};

// Overlap prevention applies to moving, so resizing and rotating are turned off.
const movable =
  NodeConstraints.Default &
  ~(NodeConstraints.Resize | NodeConstraints.Rotate | NodeConstraints.Delete);
// The column is part of the building: it cannot be selected or moved, but it still blocks other items.
const fixed = NodeConstraints.None;

const box = (
  id: string, x: number, y: number, width: number, height: number,
  fill: string, stroke: string, label = '', constraints = movable,
): NodeModel => ({
  id, offsetX: x, offsetY: y, width, height, constraints,
  shape: { type: 'Basic', shape: 'Rectangle', cornerRadius: 6 },
  style: { fill, strokeColor: stroke, strokeWidth: 1.5 },
  annotations: label ? [{ content: label, style: { color: '#1F2937', fontSize: 13 } }] : [],
});

const desk = (id: string, x: number, y: number, label: string) =>
  box(id, x, y, 130, 70, '#DBEAFE', '#2563EB', label);
const chair = (id: string, x: number, y: number) =>
  box(id, x, y, 34, 26, '#FFFFFF', '#B45309');

const group = (id: string, children: string[], stroke: string): NodeModel => ({
  id, children, constraints: movable,
  padding: { left: 8, right: 8, top: 8, bottom: 8 },
  style: { fill: 'transparent', strokeColor: stroke, strokeWidth: 1, strokeDashArray: '4 3' },
});

/** Returns a new copy of the starting layout, so that it can be reset. */
export function createFloorPlan(): NodeModel[] {
  return [
    // Single nodes
    desk('deskPriya', 125, 105, 'Priya Nair'),
    desk('deskMarcus', 340, 105, 'Marcus Lee'),
    desk('deskElena', 125, 270, 'Elena Rossi'),
    box('printer', 340, 270, 70, 60, '#E5E7EB', '#4B5563', 'Printer'),
    box('column', 500, 190, 44, 44, '#6B7280', '#374151', '', fixed),

    // Group: a table with four chairs
    chair('chair1', 665, 88), chair('chair2', 745, 88),
    box('table', 705, 140, 170, 64, '#FEF3C7', '#B45309', 'Meeting table'),
    chair('chair3', 665, 192), chair('chair4', 745, 192),
    group('meetingTable', ['chair1', 'chair2', 'table', 'chair3', 'chair4'], '#B45309'),

    // Group: a sofa with a coffee table
    box('sofa', 705, 375, 180, 54, '#D1FAE5', '#047857', 'Sofa'),
    box('coffeeTable', 705, 440, 100, 44, '#FFFFFF', '#047857', 'Coffee table'),
    group('lounge', ['sofa', 'coffeeTable'], '#047857'),
  ];
}
