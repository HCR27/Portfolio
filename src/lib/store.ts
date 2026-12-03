import { createContext, useContext } from 'react';

export interface AppCtx {
  ready: boolean;
  openCase: (index: number, from?: DOMRect) => void;
  openPalette: () => void;
  openMenu: (open: boolean) => void;
}
export const Ctx = createContext<AppCtx>({ ready: false, openCase: () => {}, openPalette: () => {}, openMenu: () => {} });
export const useApp = () => useContext(Ctx);
