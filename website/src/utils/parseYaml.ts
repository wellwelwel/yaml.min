import type { ParseOptions } from 'yaml.min';
import type {
  ParseError,
  ParseOutcome,
  ParserName,
  PlaygroundOptions,
} from '../types.ts';
import { parse, parseAll, YamlError } from 'yaml.min';
import { MAX_RESULT_LENGTH } from '../constants.ts';
import { formatResult } from './formatResult.ts';

const parsers: Record<
  ParserName,
  (source: string, options: ParseOptions) => unknown
> = { parse, parseAll };

const describeError = (error: unknown): ParseError => {
  if (error instanceof YamlError)
    return {
      label: `${error.name} [${error.code}]`,
      message: error.message,
      location: { line: error.line, column: error.column },
    };

  if (error instanceof Error)
    return { label: error.name, message: error.message, location: undefined };

  return { label: 'Error', message: String(error), location: undefined };
};

export const parseYaml = (
  source: string,
  { parser, ...parseOptions }: PlaygroundOptions
): ParseOutcome => {
  try {
    const value = parsers[parser](source, parseOptions);

    return {
      status: 'parsed',
      result: formatResult(value, MAX_RESULT_LENGTH),
    };
  } catch (error) {
    return { status: 'failed', error: describeError(error) };
  }
};
