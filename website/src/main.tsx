import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { DEFAULT_STATE } from './constants.ts';
import { readDraft } from './utils/draft.ts';
import { consumeSharedState } from './utils/shareLink.ts';
import './assets/index.css';

const initialState =
  (await consumeSharedState()) ?? readDraft() ?? DEFAULT_STATE;

createRoot(document.querySelector('#root')!).render(
  <StrictMode>
    <App initialState={initialState} />
  </StrictMode>
);
