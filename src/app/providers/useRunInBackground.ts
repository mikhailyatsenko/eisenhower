import { ComponentType, useContext, useEffect } from 'react';
import { BackgroundContext } from './BackgroundContext';

/** Hands the component, which must stay the same, over to BackgroundHost */
export const useRunInBackground = (component: ComponentType) => {
  const run = useContext(BackgroundContext);
  useEffect(() => run(component), [run, component]);
};
