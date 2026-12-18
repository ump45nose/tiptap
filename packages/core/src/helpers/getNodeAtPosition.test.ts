import Document from '@tiptap/extension-document'
import Heading from '@tiptap/extension-heading'
import Paragraph from '@tiptap/extension-paragraph'
import Text from '@tiptap/extension-text'
import { EditorState, TextSelection } from '@tiptap/pm/state'
import { describe, expect, it } from 'vite-plus/test'

import { getNodeAtPosition } from './getNodeAtPosition.js'
import { getSchemaByResolvedExtensions } from './getSchemaByResolvedExtensions.js'

const schema = getSchemaByResolvedExtensions([Document, Paragraph, Text, Heading])

const createStateWithHeading = () => {
  const doc = schema.node('doc', null, [
    schema.node('heading', { level: 1 }, [schema.text('Title')]),
  ])

  return EditorState.create({
    doc,
    selection: TextSelection.create(doc, 1),
  })
}

describe('getNodeAtPosition', () => {
  it('finds a node by its type name', () => {
    const state = createStateWithHeading()

    const [node, depth] = getNodeAtPosition(state, 'heading', 1)

    expect(node?.type.name).toBe('heading')
    expect(depth).toBe(1)
  })

  it('finds a node by its NodeType', () => {
    const state = createStateWithHeading()

    const [node, depth] = getNodeAtPosition(state, schema.nodes.heading, 1)

    expect(node?.type.name).toBe('heading')
    expect(depth).toBe(1)
  })

  it('returns null when the name does not match', () => {
    const state = createStateWithHeading()

    const [node, depth] = getNodeAtPosition(state, 'paragraph', 1)

    expect(node).toBeNull()
    expect(depth).toBe(0)
  })

  it('returns null when the NodeType does not match', () => {
    const state = createStateWithHeading()

    const [node, depth] = getNodeAtPosition(state, schema.nodes.paragraph, 1)

    expect(node).toBeNull()
    expect(depth).toBe(0)
  })
})
