# Prevent-Node-Collision
Prevent-Node-Collision is a simple React sample application that demonstrates what happens when you drag a node over another node. It uses the nodeOverlapMode property to keep nodes organized while arranging a diagram and to prevent you from accidentally placing nodes on top of one another.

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
