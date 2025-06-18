import { createTheme } from '@mui/material/styles';

// Extend the default breakpoints to include 'xxl'
declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: true; // Retain the existing breakpoints
    sm: true;
    md: true;
    lg: true;
    xl: true;
    xxl: true; // Add the new 'xxl' breakpoint
  }
  interface Palette {
    back: {
      main: string;
      light: string;
      lighter: string;
    };
    lay: {
      main: string;
      light: string;
      lighter: string;
    };
  }
  interface PaletteOptions {
    back?: {
      main: string;
      light: string;
      lighter: string;
    };
    lay: {
      main: string;
      light: string;
      lighter: string;
    };
  }
}

export const createAppTheme = () => createTheme({
  typography: {
    body1: {
      fontSize: '1em'
    }
  },
  palette: {
    mode: 'light',
    primary: {
      main: '#ffffff',
      contrastText: '#000000',
    },
    secondary: {
      main: '#f4f4f4',
      contrastText: '#313131',
    },
    background: {
      default: '#ebebeb',
      paper: '#1e1e1e',
    },
    text: {
      primary: '#000000',
      secondary: '#313131',
    },
    info: {
      main: '#0088cc',
    },
    back: {
      main: '#72bbef',
      light: '#72bbefbf',
      lighter : '#72bbef7f',
    },
    lay: {
      main: '#faa9ba',
      light: '#faa9babf',
      lighter : '#faa9ba7f',
    },
    error: {
      main: '#bd1828'
    },
    success: {
      main: '#086f3f'
    }
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 414,
      md: 768,
      lg: 1024,
      xl: 1335,
      xxl: 1600,
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          backgroundImage: 'none',
        },
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          '&:disabled': {
            color: 'initial',
            opacity: '.65'
          },
          variants: [
            {
              props: { variant: 'contained' },
              style: {
                boxShadow: 'none',
              },
            },
            {
              props: { variant: 'text' },
              style: {
                // textTransform: 'capitalize'
              },
            },
            {
              props: { variant: 'outlined' },
              style: {
                // textTransform: 'capitalize'
              },
            },
          ],
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '7px 14px',
          border: '1px solid #e1e1e1',
          color: 'inherit',
          whiteSpace: 'nowrap',
          '&.MuiTableCell-head': {
            backgroundColor: '#f4f4f4',
            fontWeight: 500,
          }
        }
      }
    },
    MuiTablePagination: {
      styleOverrides: {
        root: {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: '#f4f4f4',
          margin: '10px',
          maxHeight: 'calc(100% - 20px)'
        },
      }
    },
    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: 0,
          color: '#313131',
          cursor: 'pointer'
        }
      }
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          background: '#f4f4f4',
          padding: 0,
          overflowY: 'unset'
        }
      }
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontSize: '1rem',
          fontWeight: 400,
          background: '#cccccc',
          borderBottom: '1px solid #000000',
          padding: '8px 16px',
          minHeight: '33px',
          '&.Mui-selected': { background: '#0088cc' }
        }
      }
    },
    MuiPopover: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.1)'
        },
        paper: {
          background: '#ffffff',
          boxShadow: '0px 0px 3px 3px rgba(255,255,255,0.1)',
          border: '1px solid rgba(0,0,0,.15)',
          borderRadius: '.25rem',
          '& .css-1n5w0dc-MuiStack-root': {
            padding: '10px',
            minWidth: '200px'
          }
        }
      }
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          '& .MuiSelect-select': {
            padding: '7.5px 14px'
          }
        }
      }
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          position: 'static',
          fontSize: '1rem',
          fontWeight: 400,
          color: '#000000',
          transform: 'none',
          '&.Mui-focused': {
            color: '#000000'
          }
        }
      }
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          borderColor: '#dbdbdb',
          background: '#ffffff',
          ':hover input': {
            borderColor: '#dbdbdb',
          },
          '& .css-12ot0o3-MuiInputBase-input-MuiOutlinedInput-input': {
            padding: '10px 14px',
            WebkitBoxShadow: '0 0 0 100px #313131 inset',
            background: '#ffffff',
            borderColor: '#dbdbdb',
          },
          focus: {
            background: '#ffffff',
            WebkitBoxShadow: '0 0 0 100px #313131 inset',
          },
          "::placeholder": {
            color: '#cfcfcf',
            opacity: 1
          },
          '&::before, &::after': {
            borderBottom: 'none !important'
          },
        }
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          border: '1px solid #dbdbdb',
          background: '#ffffff',
          "::placeholder": {
            color: '#cfcfcf',
            opacity: 1
          },
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "::placeholder": {
            color: '#cfcfcf',
            opacity: 1
          },
          ':hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#b5b5b5',
          },
          '&:-webkit-autofill': {
            // WebkitBoxShadow: '0 0 0 100px #313131 inset',
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: '#dbdbdb',
            // WebkitBoxShadow: '0 0 0 100px #313131 inset  ',
          },
          "&.Mui-focused": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderWidth: '1px',
              borderColor: '#b5b5b5',
              // WebkitBoxShadow: '0 0 0 100px #313131 inset',
            },
          }
        },
      }
    }
  },
});