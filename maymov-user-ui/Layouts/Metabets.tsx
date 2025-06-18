import React, { useState } from 'react';
import { Box } from '@mui/material';
import Header from '../src/components/Header/index';
import SideBar from '../src/components/Sidebar/index';
import Footer from '../src/components/Footer';

type Props = {
  children: React.ReactNode;
};

const MetabetsLayout = ({ children }: Props) => {
  const [openNav, setOpenNav] = useState(false);

  return (
    <Box sx={{ fontFamily: '"Roboto", sans-serif', fontSize: '14px', fontWeight: 400, maxWidth: '1920px', margin: '0 auto' }}>
      <Header onOpenNav={setOpenNav} />
      <Box component="div" sx={{ display: 'flex', paddingBottom: 0.5, mt: 0.5 }}>
        <SideBar openNav={openNav} onCloseNav={setOpenNav} />
        <Box component="main" sx={{ width: {xs: '100%', lg: 'calc(100% -  280px)'}, maxWidth: '100%', px: {xs: 0, lg: 0.5} }}>
          <Box sx={{ minHeight: '80vh', pt: {xs: '10px', lg: '30px'}, px: '12px', pb: {xs: '30px', lg: '50px'} }}>
          {children}
          </Box>
          <Footer />
        </Box>
      </Box>
    </Box>
  );
}

export default MetabetsLayout;