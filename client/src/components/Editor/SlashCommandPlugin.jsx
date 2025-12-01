import { useEffect } from 'react';
import { $createParagraphNode, $insertNodes } from 'lexical';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { INSERT_IMAGE_COMMAND, INSERT_VOICE_COMMAND, INSERT_TODO_COMMAND, INSERT_DRAWING_COMMAND } from './commands';

export function SlashCommandPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    return editor.registerCommand(
      'SLASH_COMMAND',
      (payload) => {
        const { type, value } = payload;
        if (type === 'image') {
          editor.dispatchCommand(INSERT_IMAGE_COMMAND, value);
        } else if (type === 'voice') {
          editor.dispatchCommand(INSERT_VOICE_COMMAND, value);
        } else if (type === 'todo') {
          editor.dispatchCommand(INSERT_TODO_COMMAND, value);
        } else if (type === 'drawing') {
          editor.dispatchCommand(INSERT_DRAWING_COMMAND, value);
        }
        return true;
      },
      0
    );
  }, [editor]);

  return null;
}