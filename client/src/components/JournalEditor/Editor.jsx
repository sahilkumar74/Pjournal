// /client/src/components/JournalEditor/Editor.jsx
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Highlight from '@tiptap/extension-highlight';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Color from '@tiptap/extension-color';
import TextStyle from '@tiptap/extension-text-style';
import { lowlight } from 'lowlight';
import javascript from 'highlight.js/lib/languages/javascript';
import python from 'highlight.js/lib/languages/python';
import { Bold, Italic, List, Heading1, Heading2, AlignLeft, AlignCenter, AlignRight, Strikethrough, UnderlineIcon, Highlighter, Code, Palette, TableIcon, CheckSquare, LinkIcon } from 'lucide-react';
import { ChromePicker } from 'react-color';
import ImageUploader from '../ImageUploader';
import VoiceRecorder from '../VoiceRecorder';
import DrawingCanvas from '../DrawingCanvas'; // Integrated

lowlight.registerLanguage('javascript', javascript);
lowlight.registerLanguage('python', python);

const MenuBar = ({ editor, onImageAdd, onVoiceAdd, onDrawingAdd }) => {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [color, setColor] = useState('#000000');

  if (!editor) return null;

  const addTable = () => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  const addLink = () => {
    const url = prompt('Enter URL');
    if (url) editor.chain().focus().setLink({ href: url }).run();
  };
  const handleColorChange = (newColor) => {
    setColor(newColor.hex);
    editor.chain().focus().setColor(newColor.hex).run();
  };

  return (
    <div className="flex flex-wrap gap-1 p-3 border-b sticky top-0 bg-[var(--bg-secondary)] z-10" style={{ borderColor: 'var(--border)' }}>
      <button onClick={() => editor.chain().focus().toggleBold().run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('bold') ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><Bold className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().toggleItalic().run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('italic') ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><Italic className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().toggleStrike().run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('strike') ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><Strikethrough className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().toggleUnderline().run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('underline') ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><UnderlineIcon className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('heading', { level: 1 }) ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><Heading1 className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('heading', { level: 2 }) ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><Heading2 className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('bulletList') ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><List className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().toggleTaskList().run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('taskList') ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><CheckSquare className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('codeBlock') ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><Code className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().toggleHighlight().run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive('highlight') ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><Highlighter className="w-4 h-4" /></button>
      <button onClick={addTable} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"><TableIcon className="w-4 h-4" /></button>
      <button onClick={addLink} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"><LinkIcon className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().setTextAlign('left').run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive({ textAlign: 'left' }) ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><AlignLeft className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().setTextAlign('center').run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive({ textAlign: 'center' }) ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><AlignCenter className="w-4 h-4" /></button>
      <button onClick={() => editor.chain().focus().setTextAlign('right').run()} className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${editor.isActive({ textAlign: 'right' }) ? 'bg-gray-300 dark:bg-gray-600' : ''}`}><AlignRight className="w-4 h-4" /></button>
      <div className="relative">
        <button onClick={() => setShowColorPicker(!showColorPicker)} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"><Palette className="w-4 h-4" /></button>
        {showColorPicker && <ChromePicker color={color} onChange={handleColorChange} className="absolute z-10" />}
      </div>
      <div className="border-l mx-1" />
      <ImageUploader onImageAdd={(url) => editor.chain().focus().setImage({ src: url }).run()} />
      <VoiceRecorder onVoiceAdd={onVoiceAdd} />
      <button onClick={onDrawingAdd} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">Draw</button>
    </div>
  );
};

export default function Editor({ content, onUpdate, onImageAdd, onVoiceAdd }) {
  const [showDrawing, setShowDrawing] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Table.configure({ resizable: true }),
      TableRow,
      TableCell,
      TableHeader,
      CodeBlockLowlight.configure({ lowlight }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Highlight,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Underline,
      TextStyle,
      Color,
    ],
    content,
    onUpdate: ({ editor }) => onUpdate(editor.getHTML()),
  });

  const wordCount = content.replace(/<[^>]*>/g, '').trim().split(/\s+/).filter(Boolean).length;

  const handleDrawingSave = (dataUrl) => {
    editor.chain().focus().setImage({ src: dataUrl }).run();
    setShowDrawing(false);
  };

  return (
    <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
      <MenuBar editor={editor} onImageAdd={onImageAdd} onVoiceAdd={onVoiceAdd} onDrawingAdd={() => setShowDrawing(true)} />
      <EditorContent editor={editor} className="prose max-w-none p-4 min-h-80" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
      <div className="px-4 py-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
        Words: {wordCount}
      </div>
      {showDrawing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <DrawingCanvas onSave={handleDrawingSave} />
        </div>
      )}
    </div>
  );
}