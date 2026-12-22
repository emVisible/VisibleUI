import { createContext, useContext } from "react";
import type { TokenMode } from "./tokens";

export const ModeContext = createContext<TokenMode>("light");

export function useMode(): TokenMode {
  return useContext(ModeContext);
}
