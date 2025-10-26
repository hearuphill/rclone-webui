'use client';

import CloudSyncIcon from '@mui/icons-material/CloudSync';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { AppHeader } from '@/components/AppHeader';
import { ConnectionCard } from '@/components/ConnectionCard';
import { fetchConnectionSummaries } from '@/lib/mockApi';
import type { ConnectionSummary } from '@/types/connection';

export default function ConnectionsPage() {
  const { data: connections = [], refetch, isFetching } = useQuery<ConnectionSummary[]>({
    queryKey: ['connections'],
    queryFn: fetchConnectionSummaries,
  });

  return (
    <Box className="min-h-screen bg-slate-950 text-slate-100">
      <AppHeader />
      <Container maxWidth="lg" className="py-16">
        <Stack spacing={4}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack spacing={1}>
              <Typography variant="h3" fontWeight={700}>
                Connections
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Manage and monitor all configured rclone remotes in one place.
              </Typography>
            </Stack>
            <Stack direction="row" spacing={2}>
              <Button
                color="inherit"
                variant="outlined"
                startIcon={<RefreshIcon />}
                onClick={() => refetch()}
                disabled={isFetching}
              >
                Refresh
              </Button>
              <Button variant="contained" startIcon={<CloudSyncIcon />}>
                Add Remote
              </Button>
            </Stack>
          </Stack>

          <Stack spacing={3}>
            {connections.map((connection) => (
              <ConnectionCard key={connection.id} connection={connection} />
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
