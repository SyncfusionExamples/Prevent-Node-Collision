# Prevent Node Collision

An office floor planner built with React and the Syncfusion Diagram. It shows how the
`nodeOverlapMode` property stops desks and furniture from being placed on top of each other.

- **Single nodes:** three desks and a printer.
- **Group nodes:** a meeting table with four chairs, and a lounge. Each group moves and collides as one item.
- **Fixed node:** the grey column cannot be moved, but it still blocks other items.

## Run

```sh
npm install
npm run dev
```

Open the URL shown in the terminal. This sample uses `@syncfusion/ej2-react-diagrams` 36.1.32
from the public npm registry.

To remove the license banner, create a `.env.local` file with
`VITE_SYNCFUSION_LICENSE_KEY=<your key>` and restart the dev server.

## Use the feature

```tsx
<DiagramComponent nodes={nodes} nodeOverlapMode="Restrict" />
```

| Mode | When dragging | With the arrow keys |
|---|---|---|
| `None` (default) | Nodes can overlap. | Nodes can overlap. |
| `Restrict` | The node stays at the nearest position that is free. | The node stops before the overlap. |
| `Revert` | The node can pass over others, and returns to its start position if it is dropped on one. | The node stops before the overlap. |

## Test it

Select **Reset layout** before each step. The panel on the right lists any items that overlap.

| # | Action | None | Restrict | Revert |
|---|---|---|---|---|
| 1 | Drag Priya Nair onto Marcus Lee (node on node) | Overlaps | Stops at the edge | Returns |
| 2 | Drag Elena Rossi onto the meeting table (node on group) | Overlaps | Stops at the group's dashed border | Returns |
| 3 | Drag the meeting table onto Marcus Lee (group on node) | Overlaps | Stops at the edge | Returns |
| 4 | Drag the lounge onto the meeting table (group on group) | Overlaps | Stops at the edge | Returns |
| 5 | Drag Marcus Lee onto the grey column (fixed node) | Overlaps | Stops at the edge | Returns |
| 6 | Ctrl+click Priya Nair and Elena Rossi, then drag them right onto Marcus Lee | Overlaps | Both stop | Both return |
| 7 | Select Priya Nair and hold the Right arrow key | Overlaps | Stops before Marcus Lee | Stops before Marcus Lee |
| 8 | Drag an item to a free area, then select **Undo** and **Redo** | Works | Works | Works |

## Good to know

- Collisions use the rectangular bounds of a node or group, including the group's padding. Touching edges are allowed.
- Nodes that already overlap are not separated when the mode changes. Try it: overlap two items in `None`, then switch to `Restrict`.
- Only dragging and nudging are checked. Nodes that are resized, rotated, loaded or moved from code can still overlap, so this sample turns resizing and rotating off.
