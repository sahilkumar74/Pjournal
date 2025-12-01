// /client/src/components/Editor/BlockEditor.jsx
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { AutoFocusPlugin } from '@lexical/react/LexicalAutoFocusPlugin';
import LexicalErrorBoundary from '@lexical/react/LexicalErrorBoundary';
import { SlashCommandPlugin } from './SlashCommandPlugin';
import { FloatingToolbarPlugin } from './FloatingToolbarPlugin';
import { ImageNode, ImagePlugin } from './ImagePlugin';
import { VoiceNode, VoicePlugin } from './VoicePlugin';
import { TodoNode, TodoPlugin } from './TodoPlugin';
import { DrawingNode, DrawingPlugin } from './DrawingPlugin';
import { $getRoot, $createParagraphNode, $createTextNode } from 'lexical';
import { useEffect } from 'react';

const theme = {
  paragraph: 'mb-2',
  text: {
    bold: 'font-bold',
    italic: 'italic',
    underline: 'underline',
    strikethrough: 'line-through',
    code: 'font-mono bg-gray-100 px-1 rounded',
  },
};

function onError(error) {
  console.error(error);
}

const initialConfig = {
  namespace: 'YubNotes',
  theme,
  onError,
  nodes: [ImageNode, VoiceNode, TodoNode, DrawingNode],
};

export default function BlockEditor({ initialContent, onChange }) {
  const initialEditorState = () => {
    if (initialContent) {
      const parser = new DOMParser();
      const dom = parser.parseFromString(initialContent, 'text/html');
      // Simplified - in prod use lexical HTML parser
      const root = $getRoot();
      const paragraph = $createParagraphNode();
      paragraph.append($createTextNode(dom.body.textContent || ''));
      root.append(paragraph);
    }
  };

  return (
    <LexicalComposer initialConfig={{ ...initialConfig, editorState: initialEditorState }}>
      <div className="relative border rounded-xl overflow-hidden glass">
        <RichTextPlugin
          contentEditable={<ContentEditable className="p-4 min-h-64 outline-none" />}
          placeholder={<div className="absolute top-4 left-4 text-gray-400">Start typing... / for commands</div>}
          ErrorBoundary={LexicalErrorBoundary}
        />
        <HistoryPlugin />
        <AutoFocusPlugin />
        <OnChangePlugin onChange={(editorState) => {
          editorState.read(() => {
            const html = editorState.toJSON();
            onChange(JSON.stringify(html));
          });
        }} />
        <SlashCommandPlugin />
        <FloatingToolbarPlugin />
        <ImagePlugin />
        <VoicePlugin />
        <TodoPlugin />
        <DrawingPlugin />
      </div>
    </LexicalComposer>
  );
}