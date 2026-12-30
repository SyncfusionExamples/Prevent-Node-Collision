# Node overlap prevention sample

A small React + TypeScript sample for the Diagram `nodeOverlapMode` feature.

## Run locally

```sh
npm install
npm run dev
```

Use the **Individual nodes** and **Grouped nodes** tabs to try dragging nodes. The
mode selector changes between `None`, `Revert`, and `Restrict`; `None` is selected
by default.

## Overlap modes

- **None** allows overlapping during a drag.
- **Revert** returns a node to its drag-start position when dropped over another node.
- **Restrict** stops a node at another node's boundary while dragging.

Overlap prevention applies to interactive dragging, not to nodes created or
repositioned programmatically.
