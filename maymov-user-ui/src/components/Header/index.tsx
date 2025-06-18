import { useState } from 'react';
import Marquee from "react-fast-marquee";

import { Box, Button, AppBar, Toolbar, Typography, useTheme, useMediaQuery } from '@mui/material';

import { Link, useNavigate } from 'react-router';
import { List, Wallet2 } from 'react-bootstrap-icons';

import AccountPopover from '../AccountPopover';
import LoginPopup from '../PopUp/Login/view';
import SignUpPopup from '../PopUp/SignUp/view';

export default function Header({ onOpenNav }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [logInDialog, setLogInDialog] = useState(false);
  const [signUpDialog, setSignUpDialog] = useState(false);
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.up('lg'));

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();

  const handleAccPopover = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
  };

  const openAccPopover = Boolean(anchorEl);

  const handleNavOpen = () => onOpenNav(true);

  const handleLoginClose = () => {
    setLogInDialog(false);
  };

  const handleSignUpClose = () => {
    setSignUpDialog(false);
  };

  return (
    <>
      <AppBar position='sticky' sx={{ boxShadow: '#0003 0 4px 6px -1px,#0000001f 0 2px 4px -1px', pr: '0 !important' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0, md: 1 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', fontSize: '13px', fontWeight: 400, background: '#f4f4f4', color: '#222222', width: '100%', height: '33px', p: '3px 10px' }}>
            <Marquee> Our Exclusive Winning Portal is OPEN NOW! 🚀    Don't miss out on your WINNINGS today! 💰💥   Win easily with Meta Bets Today! 🎉 </Marquee>
            {!isMatch && loggedIn && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4, pl: '8px' }}>
                <Button onClick={() => navigate('/deposit-request')} variant="contained" sx={{ fontSize: '11px', fontWeight: 500, background: '#008000', border: '1px solid #2f4d60', color: '#ffffff', borderRadius: '5px', minWidth: '70px', height: '26px', p: 0 }}>Deposit</Button>
                <Button onClick={() => navigate('/withdraw-request')} variant="contained" sx={{ fontSize: '11px', fontWeight: 500, background: '#ff0000', border: '1px solid #2f4d60', color: '#ffffff', borderRadius: '5px', minWidth: '70px', height: '26px', p: 0 }}>Withdraw</Button>
              </Box>
            )}
          </Box>
        </Box>
        <Toolbar sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, minHeight: 'auto !important', height: 1, background: '#ebebeb', py: '6px', px: '10px !important' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {!isMatch &&
              <Button sx={{ color: '#000000', background: '#d5d5d5', minWidth: '24px', p: '3px' }} onClick={handleNavOpen}><List size={18} /></Button>
            }
            <Link to="/">
              <Box component="img" sx={{ maxWidth: { xs: 115, md: 150 } }} src="/assets/logo.svg" alt='logo' />
            </Link>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {loggedIn ? <>
              {isMatch && (
                <>
                  <Button onClick={() => navigate('/deposit-request')} variant="contained" sx={{ fontSize: '14px', fontWeight: 400, background: '#008000', color: '#ffffff', borderRadius: '5px', minWidth: '118px', height: '40px' }}>Deposit</Button>
                  <Button onClick={() => navigate('/withdraw-request')} variant="contained" sx={{ fontSize: '14px', fontWeight: 400, background: '#ff0000', color: '#ffffff', borderRadius: '5px', minWidth: '118px', height: '40px' }}>Withdraw</Button>
                </>
              )}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f4f4f4', borderRadius: '5px', color: '#444444', height: { xs: '36px', md: '40px' }, p: { xs: '2px 10px', md: '2px 15px' } }}>
                {isMatch && <Wallet2 size={20} />}
                <Box>
                  <Typography sx={{ fontSize: { xs: '10px', md: '12px' }, lineHeight: '16px' }}>Bal: 9.00</Typography>
                  <Typography sx={{ fontSize: { xs: '10px', md: '12px' }, lineHeight: '16px' }}>Exp: 0, bonus: 0</Typography>
                </Box>
              </Box>
              <Box>
                <Button onClick={handleAccPopover} sx={{ fontSize: { xs: '11px', md: '14px' }, fontWeight: 400, background: '#0653ac', color: '#ffffff', borderRadius: '5px', minWidth: { xs: '50px', md: '118px' }, height: { xs: '36px', md: '40px' }, padding: { xs: '2px 6px', md: '2px 25px' }, '&:after': { display: 'inline-block', marginLeft: '.255em', verticalAlign: '.255em', content: '""', borderTop: '.3em solid', borderRight: '.3em solid transparent', borderBottom: 0, borderLeft: '.3em solid transparent' } }}>pinkmonster</Button>
                <AccountPopover open={openAccPopover} anchorEl={anchorEl} onClose={handleClosePopover} />
              </Box>
            </> :
              <Box sx={{ display: 'flex', alignItems: 'center', gap:1 }}>
                <Button onClick={() => setLogInDialog(true)} sx={{ fontSize: { xs: '12px', md: '14px' }, fontWeight: 500, background: '#1475e1', color: '#ffffff', borderRadius: '5px', minWidth: { xs: '50px', md: '118px' }, height: { xs: '36px', md: '40px' }, padding: { xs: '2px 6px', md: '2px 25px' }, '&:hover': { background: '#0653ac' } }}>Log In</Button>

                <Button onClick={() => setSignUpDialog(true)} sx={{ fontSize: { xs: '12px', md: '14px' }, fontWeight: 500, background: '#0653ac', color: '#ffffff', borderRadius: '5px', minWidth: { xs: '50px', md: '118px' }, height: { xs: '36px', md: '40px' }, padding: { xs: '2px 6px', md: '2px 25px' }, '&:hover': { background: '#1475e1' } }}>Sign Up</Button>
              </Box>
            }
          </Box>
        </Toolbar>
      </AppBar>

      <LoginPopup open={logInDialog} handleClose={handleLoginClose} />
      <SignUpPopup open={signUpDialog} handleClose={handleSignUpClose} />
    </>
  )
}