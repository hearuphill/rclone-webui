'use client';

import TuneIcon from '@mui/icons-material/Tune';
import SaveIcon from '@mui/icons-material/Save';
import { Box, Button, Container, Paper, Stack, TextField, Typography, Switch, FormControlLabel } from '@mui/material';
import { useState } from 'react';
import { AppHeader } from '@/components/AppHeader';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    apiEndpoint: 'http://localhost:5572',
    autoRefresh: true,
    darkMode: true,
  });

  const handleSave = () => {
    console.log('Saving settings:', settings);
  };

  return (
    <Box className="min-h-screen bg-slate-950 text-slate-100">
      <AppHeader />
      <Container maxWidth="md" className="py-16">
        <Stack spacing={4}>
          <Stack spacing={1}>
            <Typography variant="h3" fontWeight={700}>
              Settings
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Configure your rclone WebUI experience and connection preferences.
            </Typography>
          </Stack>

          <Paper sx={{ p: 4, borderRadius: 3 }}>
            <Stack spacing={4}>
              <Stack spacing={2}>
                <Typography variant="h6" fontWeight={700} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TuneIcon />
                  General Settings
                </Typography>

                <TextField
                  fullWidth
                  label="API Endpoint"
                  value={settings.apiEndpoint}
                  onChange={(e) => setSettings({ ...settings, apiEndpoint: e.target.value })}
                  helperText="The URL of your rclone remote control API"
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.autoRefresh}
                      onChange={(e) => setSettings({ ...settings, autoRefresh: e.target.checked })}
                    />
                  }
                  label="Auto-refresh data"
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.darkMode}
                      onChange={(e) => setSettings({ ...settings, darkMode: e.target.checked })}
                    />
                  }
                  label="Dark mode"
                />
              </Stack>

              <Stack direction="row" justifyContent="flex-end" spacing={2}>
                <Button variant="outlined" color="inherit">
                  Reset
                </Button>
                <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSave}>
                  Save Changes
                </Button>
              </Stack>
            </Stack>
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
}
