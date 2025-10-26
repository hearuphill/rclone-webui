import { v4 as uuidv4 } from 'uuid';
import type { ConnectionSummary } from '@/types/connection';
import type { RemoteFile } from '@/types/remote';

const now = () => new Date().toISOString();

const connectionTemplates: Omit<ConnectionSummary, 'id'>[] = [
  {
    name: 'Personal Drive',
    status: 'connected',
    remotePath: 'drive:/',
    lastSync: now(),
    pendingJobs: 1,
  },
  {
    name: 'Team NAS',
    status: 'disconnected',
    remotePath: 'nas:/projects',
    lastSync: now(),
    pendingJobs: 0,
  },
  {
    name: 'Archive Bucket',
    status: 'connected',
    remotePath: 's3:archive',
    lastSync: now(),
    pendingJobs: 4,
  },
];

export const fetchConnectionSummaries = async (): Promise<ConnectionSummary[]> => {
  await new Promise((resolve) => setTimeout(resolve, 400));

  return connectionTemplates.map((item) => ({
    ...item,
    id: uuidv4(),
  }));
};

export const fetchRemoteFiles = async (): Promise<RemoteFile[]> => {
  await new Promise((resolve) => setTimeout(resolve, 320));

  return [
    {
      Path: '/documents',
      Name: 'documents',
      Size: 0,
      MimeType: 'inode/directory',
      ModTime: now(),
      IsDir: true,
    },
    {
      Path: '/documents/report.pdf',
      Name: 'report.pdf',
      Size: 3670016,
      MimeType: 'application/pdf',
      ModTime: now(),
      IsDir: false,
    },
    {
      Path: '/documents/design.sketch',
      Name: 'design.sketch',
      Size: 9144576,
      MimeType: 'application/octet-stream',
      ModTime: now(),
      IsDir: false,
    },
  ];
};
