import type {
  FlagName,
  OptionName,
  ParserName,
  PlaygroundOptions,
  PlaygroundState,
  Shortcut,
} from './types.ts';

export const DEFAULT_SOURCE = `server:
  host: localhost
  port: 8080
  tags: [web, production]

database:
  enabled: true
  ports:
    - 8001
    - 8002
    - 8003
`;

export const DEFAULT_OPTIONS: PlaygroundOptions = {
  parser: 'parse',
  maxDepth: 256,
  bigint: false,
  allowUnsafeKeys: false,
};

export const DEFAULT_STATE: PlaygroundState = {
  source: DEFAULT_SOURCE,
  options: DEFAULT_OPTIONS,
};

export const OPTION_NAMES: readonly OptionName[] = [
  'parser',
  'maxDepth',
  'bigint',
  'allowUnsafeKeys',
];

export const PARSER_NAMES: readonly ParserName[] = ['parse', 'parseAll'];

export const FLAG_NAMES: readonly FlagName[] = ['bigint', 'allowUnsafeKeys'];

export const MAX_DEPTH_LIMIT = 400;

export const MAX_RESULT_LENGTH = 100_000;

export const SHORTCUTS = {
  toggleComment: { label: 'Toggle comment', key: '/' },
} satisfies Record<string, Shortcut>;
