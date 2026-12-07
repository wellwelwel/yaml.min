import type { PrismTheme } from 'prism-react-renderer';
import { Highlight, themes } from 'prism-react-renderer';

const editorTheme: PrismTheme = {
  ...themes.dracula,
  styles: [
    ...themes.dracula.styles,
    { types: ['number', 'boolean'], style: { color: 'rgb(189, 147, 249)' } },
  ],
};

const LINE_CLASS_NAME =
  'relative [counter-increment:line] before:absolute before:right-full before:mr-4 before:select-none before:text-muted before:content-[counter(line)]';

const ERROR_LINE_CLASS_NAME = `${LINE_CLASS_NAME} bg-error/15 before:text-error`;

export const highlightYaml = (
  source: string,
  errorLine: number | undefined
) => (
  <Highlight code={source} language='yaml' theme={editorTheme}>
    {({ tokens, getLineProps, getTokenProps }) => (
      <>
        {tokens.map((line, lineIndex) => (
          <div
            key={lineIndex}
            {...getLineProps({
              line,
              className:
                lineIndex + 1 === errorLine
                  ? ERROR_LINE_CLASS_NAME
                  : LINE_CLASS_NAME,
            })}
          >
            {line.map((token, tokenIndex) => (
              <span key={tokenIndex} {...getTokenProps({ token })} />
            ))}
          </div>
        ))}
      </>
    )}
  </Highlight>
);
