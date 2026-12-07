import type { PlaygroundState } from '../src/types.ts';
import { describe, it, strict } from 'poku';
import { DEFAULT_OPTIONS } from '../src/constants.ts';
import { consumeSharedState, createShareLink } from '../src/utils/shareLink.ts';

const PLAYGROUND_URL = 'https://wellwelwel.github.io/yaml.min/';
const ONE_MEBIBYTE = 1_048_576;

const visit = (url: string) => {
  const address = new URL(url);
  const history = {
    replaceState: (_state: unknown, _unused: string, path: string) => {
      address.href = new URL(path, address.origin).href;
    },
  };

  Object.defineProperty(globalThis, 'location', {
    value: address,
    configurable: true,
  });
  Object.defineProperty(globalThis, 'history', {
    value: history,
    configurable: true,
  });
};

const linkFor = (state: PlaygroundState) => {
  visit(PLAYGROUND_URL);

  return createShareLink(state);
};

const openLink = (link: string) => {
  visit(link);

  return consumeSharedState();
};

await describe('A share link', async () => {
  await it('restores the YAML and the options it was created with', async () => {
    const state: PlaygroundState = {
      source: 'name: Mañana 🌅\nlist: [1, 2]\n',
      options: {
        parser: 'parseAll',
        maxDepth: 12,
        bigint: true,
        allowUnsafeKeys: true,
      },
    };

    const restored = await openLink(await linkFor(state));

    strict.deepStrictEqual(restored, state);
  });

  await it('carries the YAML and only the options that differ from the defaults', async () => {
    const link = new URL(
      await linkFor({
        source: 'a: 1',
        options: { ...DEFAULT_OPTIONS, bigint: true },
      })
    );

    const parameterNames = [...new URLSearchParams(link.hash.slice(1)).keys()];

    strict.equal(`${link.origin}${link.pathname}`, PLAYGROUND_URL);
    strict.deepStrictEqual(parameterNames, ['yaml', 'bigint']);
  });

  await it('leaves the address bar without the shared payload once opened', async () => {
    await openLink(await linkFor({ source: 'a: 1', options: DEFAULT_OPTIONS }));

    strict.equal(location.href, PLAYGROUND_URL);
  });
});

await describe('A share link from an untrusted source', async () => {
  const unexpectedOptions = {
    'an unknown parser': 'parser=constructor',
    'a depth above the limit': 'maxDepth=401',
    'a negative depth': 'maxDepth=-1',
    'a fractional depth': 'maxDepth=1.5',
    'a hexadecimal depth': 'maxDepth=0x10',
    'a depth with too many digits': 'maxDepth=0256',
    'a flag that is not "true" or "false"': 'bigint=yes&allowUnsafeKeys=1',
  };

  const malformedPayloads = {
    'text that is not base64url': '%25%25%25',
    'base64url that is not compressed': 'aGVsbG8',
  };

  for (const [name, parameters] of Object.entries(unexpectedOptions)) {
    await it(`falls back to the default options for ${name}`, async () => {
      const link = await linkFor({ source: 'a: 1', options: DEFAULT_OPTIONS });

      const restored = await openLink(`${link}&${parameters}`);

      strict.deepStrictEqual(restored, {
        source: 'a: 1',
        options: DEFAULT_OPTIONS,
      });
    });
  }

  for (const [name, payload] of Object.entries(malformedPayloads)) {
    await it(`is ignored when it carries ${name}`, async () => {
      const restored = await openLink(`${PLAYGROUND_URL}#yaml=${payload}`);

      strict.equal(restored, null);
    });
  }

  await it('opens a YAML of exactly 1 MiB', async () => {
    const source = 'a'.repeat(ONE_MEBIBYTE);

    const restored = await openLink(
      await linkFor({ source, options: DEFAULT_OPTIONS })
    );

    strict.equal(restored?.source.length, ONE_MEBIBYTE);
  });

  await it('is ignored when its YAML inflates past 1 MiB', async () => {
    const source = 'a'.repeat(ONE_MEBIBYTE + 1);

    const restored = await openLink(
      await linkFor({ source, options: DEFAULT_OPTIONS })
    );

    strict.equal(restored, null);
  });
});
