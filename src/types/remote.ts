export interface RemoteInfo {
  name: string;
  type: string;
  status: 'active' | 'inactive';
}

export interface RemoteFile {
  Path: string;
  Name: string;
  Size: number;
  MimeType: string;
  ModTime: string;
  IsDir: boolean;
}

export interface RemoteUsage {
  total: number;
  used: number;
  free: number;
}
