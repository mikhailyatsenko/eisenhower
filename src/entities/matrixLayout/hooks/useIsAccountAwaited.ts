import type { CloudUser } from '@/shared/api/auth';
import { useSyncStore } from '@/shared/stores/syncStore';
import { useTaskStore } from '@/shared/stores/tasksStore';

/**
 * The Matrix is on screen without the server, on a device that has never
 * seen the account's tasks: it looks empty, but isn't
 */
export const useIsAccountAwaited = (user: CloudUser | null) => {
  const isInCloudStorage = useTaskStore((state) => state.isInCloud);
  const isAwaitingServer = useSyncStore((state) => state.isAwaitingServer);

  return !!user && isInCloudStorage && isAwaitingServer;
};
