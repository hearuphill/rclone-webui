'use client';

import FolderIcon from '@mui/icons-material/Folder';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import type { RemoteFile } from '@/types/remote';
import { formatBytes, formatDate } from '@/utils/format';

export function FileExplorer({ files }: { files: RemoteFile[] }) {
  return (
    <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Size</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Modified</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {files.map((file) => (
            <TableRow
              key={file.Path}
              hover
              sx={{
                cursor: 'pointer',
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <TableCell>
                <Stack direction="row" alignItems="center" gap={1.5}>
                  {file.IsDir ? (
                    <FolderIcon color="primary" />
                  ) : (
                    <InsertDriveFileIcon color="action" />
                  )}
                  <Typography variant="body2" fontWeight={500}>
                    {file.Name}
                  </Typography>
                </Stack>
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="text.secondary">
                  {file.IsDir ? '—' : formatBytes(file.Size)}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="text.secondary">
                  {formatDate(file.ModTime)}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="text.secondary">
                  {file.IsDir ? 'Folder' : file.MimeType.split('/')[1] || 'File'}
                </Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
