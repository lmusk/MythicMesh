import { Box, Typography } from "@mui/material";

export default function Footer(){
  return (
    <Box component="footer" sx={{ background: '#f4f4f4', p: '30px 12px 20px' }}>
      <Box>
        RGP
      </Box>
      <Box sx={{ borderTop: '1px solid rgb(92 92 92 / 10%)', paddingTop: '20px', marginTop: '20px' }}>
        <Typography sx={{ textAlign: 'center', mb: '1rem' }}>© Copyright 2025. All Rights Reserved.</Typography>
      </Box>
    </Box>
  )
}