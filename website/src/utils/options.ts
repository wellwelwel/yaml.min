import type { FlagName, ParserName, PlaygroundOptions } from '../types.ts';
import {
  DEFAULT_OPTIONS,
  MAX_DEPTH_LIMIT,
  OPTION_NAMES,
  PARSER_NAMES,
} from '../constants.ts';

const KNOWN_PARSERS: ReadonlySet<string> = new Set(PARSER_NAMES);
const DEPTH_DIGITS = /^\d{1,3}$/;

const isParserName = (value: string | null): value is ParserName =>
  value !== null && KNOWN_PARSERS.has(value);

export const parseMaxDepth = (text: string): number | undefined => {
  if (!DEPTH_DIGITS.test(text)) return undefined;

  const maxDepth = Number(text);

  return maxDepth <= MAX_DEPTH_LIMIT ? maxDepth : undefined;
};

const readParser = (parameters: URLSearchParams): ParserName => {
  const parser = parameters.get('parser');

  return isParserName(parser) ? parser : DEFAULT_OPTIONS.parser;
};

const readMaxDepth = (parameters: URLSearchParams): number => {
  const maxDepth = parameters.get('maxDepth');
  if (maxDepth === null) return DEFAULT_OPTIONS.maxDepth;

  return parseMaxDepth(maxDepth) ?? DEFAULT_OPTIONS.maxDepth;
};

const readFlag = (parameters: URLSearchParams, name: FlagName): boolean => {
  const flag = parameters.get(name);
  if (flag === null) return DEFAULT_OPTIONS[name];

  return flag === 'true';
};

export const readOptions = (
  parameters: URLSearchParams
): PlaygroundOptions => ({
  parser: readParser(parameters),
  maxDepth: readMaxDepth(parameters),
  bigint: readFlag(parameters, 'bigint'),
  allowUnsafeKeys: readFlag(parameters, 'allowUnsafeKeys'),
});

export const toOptionEntries = (
  options: PlaygroundOptions
): [string, string][] =>
  OPTION_NAMES.filter((name) => options[name] !== DEFAULT_OPTIONS[name]).map(
    (name): [string, string] => [name, String(options[name])]
  );
