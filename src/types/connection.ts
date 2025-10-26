export type ConnectionStatus = 'connected' | 'disconnected' | 'error';

export interface ConnectionSummary {
  id: string;
  name: string;
  status: ConnectionStatus;
  remotePath: string;
  lastSync: string;
  pendingJobs: number;
}
