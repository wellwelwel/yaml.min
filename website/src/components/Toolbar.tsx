import type { ToolbarProps } from '../types.ts';
import { LinkIcon, OptionsIcon } from './icons.tsx';

const buttonClassName =
  'inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-md border bg-transparent text-sm font-semibold cursor-pointer transition hover:brightness-110';

export const Toolbar = ({
  optionsOpen,
  onToggleOptions,
  onShare,
  linkCopied,
}: ToolbarProps) => (
  <header className='border-border bg-panel flex items-center justify-between gap-4 border-b px-4 py-2.5'>
    <div className='flex items-center gap-3'>
      <button
        type='button'
        className={`${buttonClassName} ${optionsOpen ? 'border-accent text-accent' : 'border-border text-text'}`}
        aria-expanded={optionsOpen}
        onClick={onToggleOptions}
      >
        <OptionsIcon />
        Options
      </button>
      <span className='font-semibold tracking-[0.2px]'>
        yaml.min <span className='text-muted font-normal'>Playground</span>
      </span>
    </div>
    <button
      type='button'
      className={`${buttonClassName} border-border text-text min-w-28`}
      onClick={onShare}
    >
      <LinkIcon />
      {linkCopied ? 'Copied!' : 'Share'}
    </button>
  </header>
);
