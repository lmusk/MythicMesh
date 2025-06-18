import { Box, Dialog, DialogActions, DialogContent, DialogTitle, useTheme, FormControl, InputAdornment, TextField, Typography, Button, FormControlLabel, Checkbox } from "@mui/material";
import { useState } from "react";
import { Link } from "react-router";

export default function SignUpPopup({ open, handleClose }) {
  const theme = useTheme();
  const [otplogin, setOtpLogin] = useState(false)
  return (
    <Dialog open={open} onClose={handleClose} sx={{ '.MuiPaper-root': { maxWidth: { xs: '350px', sm: '450px' }, width: '100%' } }}>
      <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '26px 20px 13px' }}>
        <DialogTitle sx={{ fontWeight: 600, color: theme.palette.text.primary, p: 0 }}>Sign Up</DialogTitle>
        <Box>
          <Box component="img" width="150px" height="27px" src="/assets/logo.svg" />
        </Box>
        <DialogActions sx={{ position: 'absolute', top: '4px', right: '4px' }}>
          <Box component="a" onClick={handleClose}>
            <svg height="20" width="20" fill="#ffffff" aria-hidden="true" focusable="false" data-prefix="fad" data-icon="circle-xmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"></path><path fill="white" d="M209 175c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47z"></path></g></svg>
          </Box>
        </DialogActions>
      </Box>
      <DialogContent sx={{ p: '20px' }}>
        <FormControl sx={{ width: '100%' }}>
          <TextField type="text" placeholder="Username" sx={{ width: '100%', mb: '15px', '& .MuiOutlinedInput-root': { fontSize: '15px', background: '#eeeeee', border: '1px solid #c1c1c1', borderRadius: '5px', pl: 0 }, '& .MuiInputBase-input': { p: '11px 6px', '&::placeholder': { color: '#6c757d', opacity: 1 }, '&::-ms-input-placeholder': { color: '#6c757d' } }, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent !important' } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start" sx={{ color: '#000000', justifyContent: 'center', maxHeight: '100%', minWidth: '26px', p: '6px', mr: 0 }}>
                    {/* <UserIcon /> */}
                  </InputAdornment>
                ),
              },
            }}
            variant="outlined"
          />
          <TextField type="number" placeholder="Mobile Number" sx={{ width: '100%', mb: '15px', '& .MuiOutlinedInput-root': { fontSize: '15px', background: '#eeeeee', border: '1px solid #c1c1c1', borderRadius: '5px', pl: 0 }, '& .MuiInputBase-input': { p: '11px 6px', '&::placeholder': { color: '#6c757d', opacity: 1 }, '&::-ms-input-placeholder': { color: '#6c757d' } }, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent !important' } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start" sx={{ color: '#000000', justifyContent: 'center', maxHeight: '100%', minWidth: '26px', p: '6px', mr: 0 }}>
                    {/* <UserIcon /> */}
                  </InputAdornment>
                ),
              },
            }}
            variant="outlined"
          />
          {otplogin &&
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <TextField type="number" placeholder="-" sx={{ width: '100%', mb: '15px', '& .MuiOutlinedInput-root': { fontSize: '15px', background: '#eeeeee', border: '1px solid #c1c1c1', borderRadius: '5px', pl: 0 }, '& .MuiInputBase-input': { p: '11px 6px', '&::placeholder': { color: '#6c757d', opacity: 1 }, '&::-ms-input-placeholder': { color: '#6c757d' } }, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent !important' } }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: '#000000', justifyContent: 'center', maxHeight: '100%', minWidth: '26px', p: '6px', mr: 0 }}>
                        {/* <UserIcon /> */}
                      </InputAdornment>
                    ),
                  },
                }}
                variant="outlined"
              />
              <TextField type="number" placeholder="-" sx={{ width: '100%', mb: '15px', '& .MuiOutlinedInput-root': { fontSize: '15px', background: '#eeeeee', border: '1px solid #c1c1c1', borderRadius: '5px', pl: 0 }, '& .MuiInputBase-input': { p: '11px 6px', '&::placeholder': { color: '#6c757d', opacity: 1 }, '&::-ms-input-placeholder': { color: '#6c757d' } }, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent !important' } }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: '#000000', justifyContent: 'center', maxHeight: '100%', minWidth: '26px', p: '6px', mr: 0 }}>
                        {/* <UserIcon /> */}
                      </InputAdornment>
                    ),
                  },
                }}
                variant="outlined"
              />
              <TextField type="number" placeholder="-" sx={{ width: '100%', mb: '15px', '& .MuiOutlinedInput-root': { fontSize: '15px', background: '#eeeeee', border: '1px solid #c1c1c1', borderRadius: '5px', pl: 0 }, '& .MuiInputBase-input': { p: '11px 6px', '&::placeholder': { color: '#6c757d', opacity: 1 }, '&::-ms-input-placeholder': { color: '#6c757d' } }, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent !important' } }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: '#000000', justifyContent: 'center', maxHeight: '100%', minWidth: '26px', p: '6px', mr: 0 }}>
                        {/* <UserIcon /> */}
                      </InputAdornment>
                    ),
                  },
                }}
                variant="outlined"
              />
              <TextField type="number" placeholder="-" sx={{ width: '100%', mb: '15px', '& .MuiOutlinedInput-root': { fontSize: '15px', background: '#eeeeee', border: '1px solid #c1c1c1', borderRadius: '5px', pl: 0 }, '& .MuiInputBase-input': { p: '11px 6px', '&::placeholder': { color: '#6c757d', opacity: 1 }, '&::-ms-input-placeholder': { color: '#6c757d' } }, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent !important' } }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: '#000000', justifyContent: 'center', maxHeight: '100%', minWidth: '26px', p: '6px', mr: 0 }}>
                        {/* <UserIcon /> */}
                      </InputAdornment>
                    ),
                  },
                }}
                variant="outlined"
              />
            </Box>
          }
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: '16px' }}>
            <Button onClick={()=> setOtpLogin(true)} sx={{ fontSize: '14px', fontWeight: 600, padding: '6px 12px', background: 'transparent', border: '1px solid #1475e1', color: '#1475e1', borderRadius: '5px', textTransform: 'uppercase', width: '100%', '&:hover': { background: '#1475e1', color: '#ffffff' } }}>SMS OTP</Button>
            <Button sx={{ fontSize: '14px', fontWeight: 600, padding: '6px 12px', background: 'transparent', border: '1px solid #0653ac', color: '#0653ac', borderRadius: '5px', textTransform: 'uppercase', width: '100%', '&:hover': { background: '#0653ac', color: '#ffffff' } }}>WhatsApp OTP</Button>
          </Box>
          <TextField type="password" placeholder="Password" sx={{ width: '100%', mb: '15px', '& .MuiOutlinedInput-root': { fontSize: '15px', background: '#eeeeee', border: '1px solid #c1c1c1', borderRadius: '5px', pl: 0 }, '& .MuiInputBase-input': { p: '11px 6px', '&::placeholder': { color: '#6c757d', opacity: 1 }, '&::-ms-input-placeholder': { color: '#6c757d' } }, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent !important' } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start" sx={{ color: '#000000', justifyContent: 'center', maxHeight: '100%', minWidth: '26px', p: '6px', mr: 0 }}>
                    {/* <KeyIcon /> */}
                  </InputAdornment>
                ),
              },
            }}
            variant="outlined"
          />
          <TextField type="password" placeholder="Confirm Password" sx={{ width: '100%', mb: '15px', '& .MuiOutlinedInput-root': { fontSize: '15px', background: '#eeeeee', border: '1px solid #c1c1c1', borderRadius: '5px', pl: 0 }, '& .MuiInputBase-input': { p: '11px 6px', '&::placeholder': { color: '#6c757d', opacity: 1 }, '&::-ms-input-placeholder': { color: '#6c757d' } }, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent !important' } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start" sx={{ color: '#000000', justifyContent: 'center', maxHeight: '100%', minWidth: '26px', p: '6px', mr: 0 }}>
                    {/* <KeyIcon /> */}
                  </InputAdornment>
                ),
              },
            }}
            variant="outlined"
          />
          <Box sx={{ display: 'flex', justifyContent: 'end' }}>
            <FormControlLabel sx={{ fontSize: '12px' }} control={<Checkbox color="default" />} label="I agree to the User Agreement & confirm I am at least 18 years old" />
          </Box>
          <Button variant="contained" sx={{ fontSize: '14px', fontWeight: 600, padding: '0.61rem .75rem', background: '#1475e1', color: '#ffffff', borderRadius: '5px', textTransform: 'uppercase', mt: '16px' }}>Sign in</Button>
          <Typography sx={{ fontSize: '14px', fontWeight: 300, mt: '16px' }}>Already have an account <Box component={Link} to="/" sx={{ fontSize: '14px', fontWeight: 500, mt: '5px' }}>Sign In?</Box></Typography>
        </FormControl>
      </DialogContent>
    </Dialog>
  )
}