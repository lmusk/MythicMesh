import { MenuItem, Popover, Stack } from '@mui/material';
import { Link } from 'react-router';
import { AccountMenu } from '../../constants/AccountPopoverData';

export default function AccountPopover({ open, anchorEl, onClose }) {
  const baseStyles = {
    fontSize: '1rem',
    fontWeight: 400,
    color: '#212529',
    p: '.25rem 1rem',
    minHeight: '33px',
    ':hover': {
      color: '#1e2125',
      background: '#e9ecef',
    },
  };

  const handleClickLogout = () => {
    // Add logout logic here
    onClose();
  };

  const handleClickItem = () => {
    onClose();
  };

  const renderMenuItem = (item) => {
    switch (item.label) {
      case 'Logout':
        return (
          <MenuItem key={item.label} onClick={handleClickLogout} sx={baseStyles}>{item.label}</MenuItem>
        );

      default:
        return (
          <MenuItem key={item.label} onClick={handleClickItem} sx={baseStyles} component={item.linkTo ? Link : 'div'} to={item.linkTo}>{item.label}</MenuItem>
        );
    }
  };

  return (
    <>
      <Popover open={open} anchorEl={anchorEl} onClose={onClose} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}>
        <Stack component="ul" sx={{ px: 0, py: 0, maxHeight: { xs: '100vh', md: 'calc(100vh - 220px)' }, overflowY: 'auto', margin: 0 }}>
          {AccountMenu.map(renderMenuItem)}
        </Stack>
      </Popover>
    </>
  );
}