'use client';

import { useState } from 'react';
// material-ui
import { Box, Grid, Stack } from '@mui/system';
import { List, ListItem, ListItemText, ListItemButton, MenuItem, TextField, Typography } from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';

// project imports
import ReportCard from 'components/cards/ReportCard';
import MainCard from 'components/MainCard';

import currencyFormat from 'hooks/useCurrencyFormat';

import BasicTable from 'sections/tables/react-table/BasicTable';

// assets
import BarChartOutlined from '@ant-design/icons/BarChartOutlined';
import CalendarOutlined from '@ant-design/icons/CalendarOutlined';
import FileTextOutlined from '@ant-design/icons/FileTextOutlined';
import DownloadOutlined from '@ant-design/icons/DownloadOutlined';

// ==============================|| DASHBOARD - DEFAULT ||============================== //

// avatar style
const avatarSX = {
  width: 36,
  height: 36,
  fontSize: '1rem'
};

// action style
const actionSX = {
  mt: 0.75,
  ml: 1,
  top: 'auto',
  right: 'auto',
  alignSelf: 'flex-start',
  transform: 'none'
};

export default function DashboardDefault() {
  const [value, setValue] = useState('today');
  const [pendingDateRange, setPendingDateRange] = useState<{ from: Date | null; to: Date | null }>({
    from: null,
    to: null
  });

  const handlePendingFromChange = (newValue: Date | null) => {
    setPendingDateRange((prev) => ({ ...prev, from: newValue }));
  };

  const handlePendingToChange = (newValue: Date | null) => {
    setPendingDateRange((prev) => ({ ...prev, to: newValue }));
  };

  const status = [
    {
      value: 'today',
      label: 'Today'
    },
    {
      value: 'yesterday',
      label: 'Yesterday'
    },
    {
      value: 'last7days',
      label: 'Last 7 Days'
    },
    {
      value: 'last15days',
      label: 'Last 15 Days'
    },
    {
      value: 'this-month',
      label: 'This Month'
    },
    {
      value: 'this-year',
      label: 'This Year'
    }
  ];

  return (
    <>
      <Grid container alignItems="center" justifyContent="space-between" spacing={1}>
        <Typography variant="h4">Dashboard</Typography>
        <Grid container spacing={2}>
          <TextField
            id="standard-select-currency"
            size="small"
            select
            value={value}
            onChange={(e) => setValue(e.target.value)}
            sx={{ '& .MuiInputBase-input': { pt: '9px', pb: '4px', fontSize: '0.875rem' } }}
          >
            {status.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DateTimePicker
              label="From"
              value={pendingDateRange.from}
              onChange={handlePendingFromChange}
              sx={{
                '&.MuiPickersTextField-root': { flexDirection: 'row', alignItems: 'center' },
                '& .MuiInputLabel-root.MuiInputLabel-shrink, .MuiInputLabel-root': {
                  position: 'static',
                  background: 'transparent',
                  marginLeft: 0,
                  transform: 'none',
                  padding: '0 8px',
                  lineHeight: '1rem'
                },
                '& .MuiPickersSectionList-root': { padding: '6.5px 0', width: '160px', opacity: 1 },
                '& .MuiPickersOutlinedInput-notchedOutline .css-kg5swy span': { display: 'none' }
              }}
            />
            <DateTimePicker
              label="To"
              value={pendingDateRange.to}
              onChange={handlePendingToChange}
              sx={{
                '&.MuiPickersTextField-root': { flexDirection: 'row', alignItems: 'center' },
                '& .MuiInputLabel-root.MuiInputLabel-shrink, .MuiInputLabel-root': {
                  position: 'static',
                  background: 'transparent',
                  marginLeft: 0,
                  transform: 'none',
                  padding: '0 8px',
                  lineHeight: '1rem'
                },
                '& .MuiPickersSectionList-root': { padding: '6.5px 0', width: '160px', opacity: 1 },
                '& .MuiPickersOutlinedInput-notchedOutline .css-kg5swy span': { display: 'none' }
              }}
            />
          </LocalizationProvider>
        </Grid>
      </Grid>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, lg: 3, sm: 6 }}>
          <ReportCard primary="10" secondary="New Clients" color="secondary.main" iconPrimary={BarChartOutlined} />
        </Grid>
        <Grid size={{ xs: 12, lg: 3, sm: 6 }}>
          <ReportCard
            primary={
              <>
                {currencyFormat(9000)}{' '}
                <Box component="span" sx={{ fontSize: '1.1rem', fontweight: 400 }}>
                  (9)
                </Box>
              </>
            }
            secondary="First Time Deposits"
            color="error.main"
            iconPrimary={CalendarOutlined}
          />
        </Grid>
        <Grid size={{ xs: 12, lg: 3, sm: 6 }}>
          <ReportCard primary={currencyFormat(1000)} secondary="DMW" color="success.dark" iconPrimary={FileTextOutlined} />
        </Grid>
        <Grid size={{ xs: 12, lg: 3, sm: 6 }}>
          <ReportCard primary="2" secondary="Active Panel" color="primary.main" iconPrimary={DownloadOutlined} />
        </Grid>
      </Grid>
      <Grid container alignItems="center" justifyContent="space-between" spacing={1} sx={{ mt: 2 }}>
        <Typography variant="h5">Deposit/Withdraw</Typography>
        <Grid container spacing={2}>
          <TextField
            id="standard-select-currency"
            size="small"
            select
            value={value}
            onChange={(e) => setValue(e.target.value)}
            sx={{ '& .MuiInputBase-input': { pt: '9px', pb: '4px', fontSize: '0.875rem' } }}
          >
            {status.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DateTimePicker
              label="From"
              value={pendingDateRange.from}
              onChange={handlePendingFromChange}
              sx={{
                '&.MuiPickersTextField-root': { flexDirection: 'row', alignItems: 'center' },
                '& .MuiInputLabel-root.MuiInputLabel-shrink, .MuiInputLabel-root': {
                  position: 'static',
                  background: 'transparent',
                  marginLeft: 0,
                  transform: 'none',
                  padding: '0 8px',
                  lineHeight: '1rem'
                },
                '& .MuiPickersSectionList-root': { padding: '6.5px 0', width: '160px', opacity: 1 },
                '& .MuiPickersOutlinedInput-notchedOutline .css-kg5swy span': { display: 'none' }
              }}
            />
            <DateTimePicker
              label="To"
              value={pendingDateRange.to}
              onChange={handlePendingToChange}
              sx={{
                '&.MuiPickersTextField-root': { flexDirection: 'row', alignItems: 'center' },
                '& .MuiInputLabel-root.MuiInputLabel-shrink, .MuiInputLabel-root': {
                  position: 'static',
                  background: 'transparent',
                  marginLeft: 0,
                  transform: 'none',
                  padding: '0 8px',
                  lineHeight: '1rem'
                },
                '& .MuiPickersSectionList-root': { padding: '6.5px 0', width: '160px', opacity: 1 },
                '& .MuiPickersOutlinedInput-notchedOutline .css-kg5swy span': { display: 'none' }
              }}
            />
          </LocalizationProvider>
        </Grid>
      </Grid>
      <Grid container alignItems="center" justifyContent="space-between">
        <MainCard sx={{ width: { xs: '100%', md: 'calc(50% - 10px)' }, mt: 2 }} content={false}>
          <List
            component="nav"
            sx={{
              px: 0,
              py: 0,
              '& .MuiListItemButton-root': {
                py: 1.5,
                px: 2,
                '& .MuiAvatar-root': avatarSX,
                '& .MuiListItemSecondaryAction-root': { ...actionSX, position: 'relative' }
              }
            }}
          >
            <ListItem component={ListItemButton} divider sx={{ pointerEvents: 'none' }}>
              <ListItemText primary={<Typography variant="subtitle1">Deposit</Typography>} />
            </ListItem>
            <ListItem
              component={ListItemButton}
              divider
              secondaryAction={
                <Stack sx={{ alignItems: 'flex-end' }}>
                  <Typography variant="subtitle1" noWrap>
                    {currencyFormat(9800)}
                  </Typography>
                  <Typography variant="h6" color="secondary" noWrap>
                    (12)
                  </Typography>
                </Stack>
              }
            >
              <ListItemText primary={<Typography variant="subtitle1">Total Deposit</Typography>} secondary="8/18/2025, 1:45 PM" />
            </ListItem>
            <ListItem
              component={ListItemButton}
              secondaryAction={
                <Stack sx={{ alignItems: 'flex-end' }}>
                  <Typography variant="subtitle1" noWrap>
                    {currencyFormat(9800)}
                  </Typography>
                  <Typography variant="h6" color="secondary" noWrap>
                    (2)
                  </Typography>
                </Stack>
              }
            >
              <ListItemText primary={<Typography variant="subtitle1">Pending Deposit</Typography>} secondary="8/18/2025, 1:45 PM" />
            </ListItem>
          </List>
        </MainCard>
        <MainCard sx={{ width: { xs: '100%', md: 'calc(50% - 10px)' }, mt: 2 }} content={false}>
          <List
            component="nav"
            sx={{
              px: 0,
              py: 0,
              '& .MuiListItemButton-root': {
                py: 1.5,
                px: 2,
                '& .MuiAvatar-root': avatarSX,
                '& .MuiListItemSecondaryAction-root': { ...actionSX, position: 'relative' }
              }
            }}
          >
            <ListItem component={ListItemButton} divider>
              <ListItemText primary={<Typography variant="subtitle1">Withdraw</Typography>} />
            </ListItem>
            <ListItem
              component={ListItemButton}
              divider
              secondaryAction={
                <Stack sx={{ alignItems: 'flex-end' }}>
                  <Typography variant="subtitle1" noWrap>
                    {currencyFormat(4800)}
                  </Typography>
                  <Typography variant="h6" color="secondary" noWrap>
                    (12)
                  </Typography>
                </Stack>
              }
            >
              <ListItemText primary={<Typography variant="subtitle1">Total Withdraw</Typography>} secondary="8/18/2025, 1:45 PM" />
            </ListItem>
            <ListItem
              component={ListItemButton}
              secondaryAction={
                <Stack sx={{ alignItems: 'flex-end' }}>
                  <Typography variant="subtitle1" noWrap>
                    {currencyFormat(400)}
                  </Typography>
                  <Typography variant="h6" color="secondary" noWrap>
                    (2)
                  </Typography>
                </Stack>
              }
            >
              <ListItemText primary={<Typography variant="subtitle1">Pending Withdraw</Typography>} secondary="8/18/2025, 1:45 PM" />
            </ListItem>
          </List>
        </MainCard>
      </Grid>
      <Grid container alignItems="center" justifyContent="space-between" spacing={1} sx={{ mt: 2 }}>
        <Typography variant="h5">Transfer Report</Typography>
        <Grid container spacing={2}>
          <TextField
            id="standard-select-currency"
            size="small"
            select
            value={value}
            onChange={(e) => setValue(e.target.value)}
            sx={{ '& .MuiInputBase-input': { pt: '9px', pb: '4px', fontSize: '0.875rem' } }}
          >
            {status.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DateTimePicker
              label="From"
              value={pendingDateRange.from}
              onChange={handlePendingFromChange}
              sx={{
                '&.MuiPickersTextField-root': { flexDirection: 'row', alignItems: 'center' },
                '& .MuiInputLabel-root.MuiInputLabel-shrink, .MuiInputLabel-root': {
                  position: 'static',
                  background: 'transparent',
                  marginLeft: 0,
                  transform: 'none',
                  padding: '0 8px',
                  lineHeight: '1rem'
                },
                '& .MuiPickersSectionList-root': { padding: '6.5px 0', width: '160px', opacity: 1 },
                '& .MuiPickersOutlinedInput-notchedOutline .css-kg5swy span': { display: 'none' }
              }}
            />
            <DateTimePicker
              label="To"
              value={pendingDateRange.to}
              onChange={handlePendingToChange}
              sx={{
                '&.MuiPickersTextField-root': { flexDirection: 'row', alignItems: 'center' },
                '& .MuiInputLabel-root.MuiInputLabel-shrink, .MuiInputLabel-root': {
                  position: 'static',
                  background: 'transparent',
                  marginLeft: 0,
                  transform: 'none',
                  padding: '0 8px',
                  lineHeight: '1rem'
                },
                '& .MuiPickersSectionList-root': { padding: '6.5px 0', width: '160px', opacity: 1 },
                '& .MuiPickersOutlinedInput-notchedOutline .css-kg5swy span': { display: 'none' }
              }}
            />
          </LocalizationProvider>
        </Grid>
      </Grid>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <BasicTable striped />
      </Grid>
    </>
  );
}
