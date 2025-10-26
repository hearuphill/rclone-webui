"use client";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FolderIcon from "@mui/icons-material/Folder";
import SyncIcon from "@mui/icons-material/Sync";
import {
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import Button from "@mui/material/Button";
import { alpha } from "@mui/material/styles";
import type { ConnectionSummary } from "@/types/connection";
import { formatDate } from "@/utils/format";

const STATUS_CONFIG = {
  connected: {
    label: "Connected",
    icon: CheckCircleIcon,
    color: "success" as const,
  },
  disconnected: {
    label: "Disconnected",
    icon: HighlightOffIcon,
    color: "warning" as const,
  },
  error: {
    label: "Error",
    icon: ErrorOutlineIcon,
    color: "error" as const,
  },
};

export function ConnectionCard({ connection }: { connection: ConnectionSummary }) {
  const status = STATUS_CONFIG[connection.status];
  const StatusIcon = status.icon;

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: (theme) => `1px solid ${alpha(theme.palette.divider, 0.25)}`,
        backgroundImage: (theme) =>
          `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.08)}, ${alpha(
            theme.palette.background.paper,
            0.95,
          )})`,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardHeader
        title={
          <Stack direction="row" alignItems="center" gap={1.5}>
            <span className="h-10 w-10 rounded-2xl bg-primary-500/15 text-primary-500 inline-flex items-center justify-center">
              <FolderIcon />
            </span>
            <div>
              <Typography variant="h6" component="p" className="font-semibold">
                {connection.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {connection.remotePath}
              </Typography>
            </div>
          </Stack>
        }
        action={
          <Chip
            color={status.color}
            icon={<StatusIcon fontSize="small" />}
            label={status.label}
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        }
        sx={{ pb: 0 }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Stack spacing={2.5} mt={1.5}>
          <Stack direction="row" gap={1.5} alignItems="center">
            <SyncIcon color="primary" />
            <div>
              <Typography variant="subtitle2" className="uppercase tracking-wide text-xs">
                Pending jobs
              </Typography>
              <Typography variant="h6" component="p">
                {connection.pendingJobs}
              </Typography>
            </div>
          </Stack>

          <Divider light />

          <Stack direction="row" gap={1.5} alignItems="center">
            <AccessTimeIcon color="primary" />
            <div>
              <Typography variant="subtitle2" className="uppercase tracking-wide text-xs">
                Last sync
              </Typography>
              <Typography variant="body1">{formatDate(connection.lastSync)}</Typography>
            </div>
          </Stack>
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 3, pb: 3, display: "flex", justifyContent: "space-between" }}>
        <Stack direction="row" spacing={1}>
          <Tooltip title="Open remote">
            <IconButton color="primary" size="small">
              <FolderIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Trigger sync">
            <IconButton color="primary" size="small">
              <SyncIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
        <Button color="primary" variant="contained" size="small">
          Manage
        </Button>
      </CardActions>
    </Card>
  );
}
