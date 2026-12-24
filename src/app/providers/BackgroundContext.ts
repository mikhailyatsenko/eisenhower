import { ComponentType, createContext } from 'react';

export type RunInBackground = (component: ComponentType) => void;

/** How a page reaches BackgroundHost in the root layout */
export const BackgroundContext = createContext<RunInBackground>(() => {});
