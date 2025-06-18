import { Box, Button, FormControl, InputAdornment, TextField, Typography, useTheme } from "@mui/material";
import { Link, useNavigate } from "react-router";

export default function Login() {
  const theme = useTheme();
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/home")
  }
  return (
    <>
      <Box sx={{ position: 'fixed', top: 0, left: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundImage: 'url(/assets/loginBG.webp)', backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundColor: '#090909', width: '100%', height: '100%', '&:after': { content: '""', position: 'absolute', height: '100%', width: '100%', background: '#6f737759', zIndex: -1 } }}>
        <Box sx={{ minWidth: {xs: '350px', sm: '400px'} }}>
          <Box sx={{ textAlign: '-webkit-center', paddingTop: '20px', marginBottom: '20px' }} >
            <Box component="img" width="219px" height="42px" src="/assets/logo.svg" />
          </Box>
          <Box sx={{ position: 'relative', maxWidth: '400px', backgroundColor: theme.palette.secondary.main, borderRadius: '16px', border: `2px solid ${theme.palette.secondary.main}`, padding: '20px 20px 6px', margin: 'auto' }}>
            <Typography variant="h1" sx={{ fontSize: '20px', fontWeight: 400, color: theme.palette.primary.contrastText, textAlign: 'center', mb: '20px' }}>
              LOGIN
            </Typography>
            <Box component={Link} to="/" sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '30px', width: '30px', borderRadius: '50%', color: '#444444', fontSize: '30px', fontFamily: 'math', position: 'absolute', right: '10px', top: '10px', transform: 'rotate(45deg)', cursor: 'pointer' }}>+</Box>
            <FormControl sx={{ width: '100%' }}>
              <TextField placeholder="Username" sx={{ width: '100%', mb: '15px', '& .MuiOutlinedInput-root': { fontSize: '15px', background: '#eeeeee', border: '1px solid #c1c1c1', borderRadius: '5px', pl: 0 }, '& .MuiInputBase-input': { p: '11px 6px', '&::placeholder': { color: '#6c757d', opacity: 1 }, '&::-ms-input-placeholder': { color: '#6c757d' } }, '& .MuiOutlinedInput-notchedOutline': {borderColor: 'transparent !important'} }}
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
              <TextField type="password" placeholder="Password" sx={{ width: '100%', mb: '15px', '& .MuiOutlinedInput-root': { fontSize: '15px', background: '#eeeeee', border: '1px solid #c1c1c1', borderRadius: '5px', pl: 0 }, '& .MuiInputBase-input': { p: '11px 6px', '&::placeholder': { color: '#6c757d', opacity: 1 }, '&::-ms-input-placeholder': { color: '#6c757d' } }, '& .MuiOutlinedInput-notchedOutline': {borderColor: 'transparent !important'} }}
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
              <Typography sx={{ fontWeight: 300, color: '#444444', mt: '5px' }}>Forgot <Box component={Link} to="/" sx={{ fontWeight: 500 }}>Username or Password?</Box></Typography>
              <Button variant="contained" onClick={handleLogin} sx={{ fontSize: '14px', fontWeight: 600, padding: '0.61rem .75rem', background: '#1475e1', borderRadius: '5px', textTransform: 'uppercase', mt: '16px' }}>Log in</Button>
              <Button variant="contained" sx={{ fontSize: '14px', fontWeight: 600, padding: '0.61rem .75rem', mt: '0.5rem', background: '#0653ac', borderRadius: '5px', textTransform: 'uppercase'  }}>Sign in with Demo</Button>
            </FormControl>
          </Box>
        </Box>
      </Box>
    </>
  )
}