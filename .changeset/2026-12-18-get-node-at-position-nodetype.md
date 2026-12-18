---
'@tiptap/core': patch
---

`getNodeAtPosition` now finds nodes when passed a `NodeType`, matching its `string | NodeType` signature. Previously only a type name worked and a `NodeType` always returned `[null, 0]`.