export interface RichTextMention {
  id: string;
  label: string;
}
export type RichTextInlineNode =
  | { type: 'text'; text: string }
  | { type: 'hardBreak' }
  | { type: 'mention'; attrs: RichTextMention };
export interface RichTextBlockNode {
  type: 'paragraph';
  content?: RichTextInlineNode[];
}
export interface RichTextDocument {
  type: 'doc';
  content?: RichTextBlockNode[];
}

export interface RichTextProps {
  document: RichTextDocument;
  renderMention?: (mention: RichTextMention) => any;
  className?: string;
}

/** Read-only renderer for a Tiptap-shaped JSON document — paragraph/hardBreak/text/mention nodes only (the subset this product's editor emits, not the full Tiptap schema). */
export function RichText(props: RichTextProps): any;
