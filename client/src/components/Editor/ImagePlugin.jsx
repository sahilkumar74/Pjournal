import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $createNodeWithProps } from 'lexical';

export const INSERT_IMAGE_COMMAND = 'INSERT_IMAGE_COMMAND';

export class ImageNode extends $createNodeWithProps('Image', {
  src: '',
  alt: '',
  width: 300,
}) {
  static getType() { return 'image'; }
  static clone(node) { return new ImageNode(node.__src, node.__alt, node.__width); }
  createDOM() {
    const el = document.createElement('img');
    el.src = this.__src;
    el.alt = this.__alt;
    el.style.maxWidth = '100%';
    el.style.borderRadius = '8px';
    return el;
  }
}

export function ImagePlugin() {
  const [editor] = useLexicalComposerContext();
  useEffect(() => {
    editor.registerCommand(INSERT_IMAGE_COMMAND, (url) => {
      const imageNode = new ImageNode(url, 'Image');
      $insertNodes([imageNode, $createParagraphNode()]);
      return true;
    }, 0);
  }, [editor]);
  return null;
}