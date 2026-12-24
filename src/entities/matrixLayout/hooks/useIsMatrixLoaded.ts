import type { useAuth } from '@/shared/api/auth';
import { useTaskStore } from '@/shared/stores/tasksStore';
import { useIsUIStoreRestored } from '@/shared/stores/uiStore';

/**
 * The Matrix can be shown: it's known whose it is, the device's storage is
 * read, and a signed-in user's tasks have come from the cloud
 */
export const useIsMatrixLoaded = ({
  user,
  isLoading,
}: Pick<ReturnType<typeof useAuth>, 'user' | 'isLoading'>) => {
  // The server's HTML doesn't know the stored view: neither view flashes
  const isUIStoreRestored = useIsUIStoreRestored();
  // Until the cloud Matrix arrives, from the moment the user is known: the
  // device's tasks never flash in between. An error doesn't hide the Matrix.
  const isCloudLoaded = useTaskStore((state) => state.isCloudLoaded);

  return !isLoading && isUIStoreRestored && (!user || isCloudLoaded);
};
