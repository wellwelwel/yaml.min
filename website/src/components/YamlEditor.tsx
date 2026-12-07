import type { KeyboardEvent } from 'react';
import type { YamlEditorProps } from '../types.ts';
import EditorImport from 'react-simple-code-editor';
import { SHORTCUTS } from '../constants.ts';
import { highlightYaml } from '../utils/highlightYaml.tsx';
import { toggleLineComment } from '../utils/toggleLineComment.ts';

const EDITOR_ID = 'yaml-editor';
const EDITOR_PADDING = { top: 16, right: 16, bottom: 16, left: 56 };

const unwrapDefault = <T,>(value: T | { default: T }): T =>
  value !== null && typeof value === 'object' && 'default' in value
    ? value.default
    : value;

const Editor = unwrapDefault(EditorImport);

const isToggleCommentShortcut = (event: KeyboardEvent) =>
  (event.metaKey || event.ctrlKey) && event.key === SHORTCUTS.toggleComment.key;

export const YamlEditor = ({
  source,
  errorLine,
  onSourceChange,
}: YamlEditorProps) => {
  const toggleComment = (textarea: HTMLTextAreaElement) => {
    const edit = toggleLineComment(
      textarea.value,
      textarea.selectionStart,
      textarea.selectionEnd
    );

    onSourceChange(edit.value);
    requestAnimationFrame(() =>
      textarea.setSelectionRange(edit.selectionStart, edit.selectionEnd)
    );
  };

  const handleKeyDown = (event: KeyboardEvent<Element>) => {
    if (!isToggleCommentShortcut(event)) return;
    if (!(event.currentTarget instanceof HTMLTextAreaElement)) return;

    event.preventDefault();
    toggleComment(event.currentTarget);
  };

  return (
    <div className='bg-bg min-h-0 overflow-auto'>
      <label htmlFor={EDITOR_ID} className='sr-only'>
        YAML
      </label>
      <Editor
        className='min-h-full font-mono text-sm leading-[1.6] [tab-size:2] [counter-reset:line]'
        textareaClassName='outline-none caret-text'
        textareaId={EDITOR_ID}
        value={source}
        onValueChange={onSourceChange}
        onKeyDown={handleKeyDown}
        highlight={(code) => highlightYaml(code, errorLine)}
        padding={EDITOR_PADDING}
        spellCheck={false}
      />
    </div>
  );
};
