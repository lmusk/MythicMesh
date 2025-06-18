import { Box, CircularProgress } from "@mui/material";

export const Loading = () => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', flex: 1 }}>
      <CircularProgress />
    </Box>
  )
};