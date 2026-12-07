import type {
  FormattedResult,
  ParseError,
  ResultPanelProps,
  ResultTokenKind,
} from '../types.ts';
import { MAX_RESULT_LENGTH } from '../constants.ts';

const tokenStyles: Record<ResultTokenKind, string> = {
  plain: '',
  string: 'text-string',
  number: 'text-accent',
  boolean: 'text-accent',
  nullish: 'text-muted',
};

const ParsedResult = ({ tokens, truncated }: FormattedResult) => (
  <>
    <pre className='p-4 font-mono text-sm leading-[1.6] wrap-break-word whitespace-pre-wrap'>
      {tokens.map((token, index) => (
        <span key={index} className={tokenStyles[token.kind]}>
          {token.text}
        </span>
      ))}
    </pre>
    {truncated ? (
      <p className='text-muted px-4 pb-4 text-xs'>
        Output truncated at {MAX_RESULT_LENGTH.toLocaleString('en-US')}{' '}
        characters.
      </p>
    ) : null}
  </>
);

const FailedResult = ({ label, message, location }: ParseError) => (
  <div className='border-error/40 bg-error/[0.08] text-error m-4 rounded-md border p-4 font-mono text-sm'>
    <p className='font-semibold'>{label}</p>
    {location !== undefined && (
      <p className='text-xs opacity-80'>
        Line {location.line}, column {location.column}
      </p>
    )}
    <p className='mt-3 wrap-break-word whitespace-pre-wrap'>{message}</p>
  </div>
);

export const ResultPanel = ({ outcome }: ResultPanelProps) => (
  <section
    aria-label='Result'
    className='bg-panel border-border min-h-0 overflow-auto border-t md:border-t-0 md:border-l'
  >
    {outcome.status === 'parsed' ? (
      <ParsedResult {...outcome.result} />
    ) : (
      <FailedResult {...outcome.error} />
    )}
  </section>
);
