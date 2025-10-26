'use client';

import SyncAltIcon from '@mui/icons-material/SyncAlt';
import AddIcon from '@mui/icons-material/Add';
import { Box, Button, Container, Paper, Stack, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { AppHeader } from '@/components/AppHeader';
import { ConnectionCard } from '@/components/ConnectionCard';
import { FileExplorer } from '@/components/FileExplorer';
import { fetchConnectionSummaries, fetchRemoteFiles } from '@/lib/mockApi';
import type { ConnectionSummary } from '@/types/connection';
import type { RemoteFile } from '@/types/remote';

export default function HomePage() {
  useEffect(() => {
    document.title = 'Rclone WebUI · Dashboard';
  }, []);

  const {
    data: connections = [],
    isPending: isLoadingConnections,
  } = useQuery<ConnectionSummary[]>({
    queryKey: ['connections'],
    queryFn: fetchConnectionSummaries,
  });

  const { data: files = [], isPending: isLoadingFiles } = useQuery<RemoteFile[]>({
    queryKey: ['remote-files'],
    queryFn: fetchRemoteFiles,
  });

  return (
    <Box className="min-h-screen bg-slate-950 text-slate-100">
      <AppHeader />
      <Container maxWidth="lg" className="py-16">
        <Stack spacing={6}>
          <Stack spacing={1.5}>
            <Typography variant="overline" sx={{ letterSpacing: 3 }} color="primary.light">
              Rclone Web UI
            </Typography>
            <Stack direction={{ xs: 'column', md: 'row' }} alignItems={{ xs: 'flex-start', md: 'center' }} justifyContent="space-between" gap={2}>
              <div>
                <Typography variant="h3" fontWeight={700} className="tracking-tight">
                  Manage all of your remotes effortlessly
                </Typography>
                <Typography variant="body1" className="max-w-2xl text-slate-300">
                  Monitor rclone connections, synchronize data, and inspect remote files with a unified, responsive dashboard built on Next.js, Tailwind CSS, and Material UI.
                </Typography>
              </div>
              <Stack direction={{ xs: 'column', sm: 'row' }} gap={2}>
                <Button variant="contained" startIcon={<SyncAltIcon />} size="large">
                  Run Smart Sync
                </Button>
                <Button variant="outlined" startIcon={<AddIcon />} size="large" color="inherit">
                  New Connection
                </Button>
              </Stack>
            </Stack>
          </Stack>

          <Stack spacing={3}>
            <Typography variant="h5" fontWeight={700}>
              Active connections
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={3}>
              {isLoadingConnections ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <Box key={index} sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(33.333% - 16px)' } }}>
                    <Paper
                      variant="outlined"
                      sx={{
                        borderRadius: 3,
                        p: 3,
                        minHeight: 240,
                        bgcolor: 'rgba(255,255,255,0.02)',
                      }}
                    />
                  </Box>
                ))
              ) : (
                connections.map((connection) => (
                  <Box key={connection.id} sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(33.333% - 16px)' } }}>
                    <ConnectionCard connection={connection} />
                  </Box>
                ))
              )}
            </Stack>
          </Stack>

          <Stack spacing={3}>
            <Typography variant="h5" fontWeight={700}>
              Remote explorer
            </Typography>
            {isLoadingFiles ? (
              <Paper
                variant="outlined"
                sx={{ borderRadius: 3, p: 6, textAlign: 'center', color: 'text.disabled' }}
              >
                Loading remote content...
              </Paper>
            ) : (
              <FileExplorer files={files ?? []} />
            )}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
