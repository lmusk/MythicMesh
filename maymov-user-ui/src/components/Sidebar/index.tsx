import { Box, Button, Drawer, Stack, useMediaQuery, useTheme } from "@mui/material";
import { BoxFill, Fire, RocketTakeoffFill, Star, XSquare } from "react-bootstrap-icons";
import { Link } from "react-router";
import { AffiliateIcon, BlackJackIcon, CardIcon, HistoryIcon, NotesIcon, PokerChip, Roulette, SlotIcon } from "../common/SVGComponent/view";

export default function Sidebar({ openNav, onCloseNav }) {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.up('lg'));

  const handleNavClose = () => onCloseNav(false);
  const linkStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '9px',
    fontSize: '14px',
    fontWeight: 400,
    color: '#000000',
    opacity: 0.8,
    padding: '8px 16px',
    ':hover': {
      background: '#f4f4f4',
      opacity: 1
    }
  }
  const renderMenuItems = () => {
    return (
      <Box sx={{ p: '8px' }}>
        <Box sx={{ background: '#ebebeb', borderRadius: '5px', mb: '8px' }}>
          <Box component={Link} to="/recent-game/1" sx={linkStyle}>
            <Star size={20} />
            Favourites
          </Box>
          <Box component={Link} to="/recent-game/2" sx={linkStyle}>
            <HistoryIcon />
            Recents
          </Box>
          <Box component={Link} to="/current-bets" sx={linkStyle}>
            <NotesIcon />
            My Bets
          </Box>
        </Box>
        <Box sx={{ background: '#ebebeb', borderRadius: '5px', mb: '8px' }}>
          <Box component={Link} to="/slot" sx={linkStyle}>
            <SlotIcon />
            Slots
          </Box>
          <Box component={Link} to="/casino/live-casino/3" sx={linkStyle}>
            <PokerChip />
            Live Casino
          </Box>
          <Box component={Link} to="/brinogame/5" sx={linkStyle}>
            <RocketTakeoffFill size={20} />
            New Releases
          </Box>
          <Box component={Link} to="/brinogame/2" sx={linkStyle}>
            <Fire size={20} />
            Table Games
          </Box>
          <Box component={Link} to="/casino/blackjack/0" sx={linkStyle}>
            <BlackJackIcon />
            Blackjack
          </Box>
          <Box component={Link} to="/casino/baccarat/0" sx={linkStyle}>
            <CardIcon />
            Baccarat
          </Box>
          <Box component={Link} to="/casino/roulette/0" sx={linkStyle}>
            <Roulette />
            Roulette
          </Box>
        </Box>
        <Box sx={{ background: '#ebebeb', borderRadius: '5px', mb: '8px' }}>
          <Box component={Link} to="/provider" sx={linkStyle}>
            <BoxFill size={20} />
            Providers
          </Box>
          <Box component={Link} to="/promotion" sx={linkStyle}>
            <BoxFill size={20} />
            Promotion
          </Box>
          <Box component={Link} to="/" sx={linkStyle}>
            <AffiliateIcon />
            Affiliate
          </Box>
        </Box>
      </Box>
    )
  };

  return (
    <>
      {isMatch ?
        <Stack component="aside" sx={{ position: 'sticky', left: 0, top: '89px', width: '280px', height: '100%', zIndex: 1099, backgroundColor: '#f4f4f4', pt: '20px', overflowY: 'auto'  }}>
          {renderMenuItems()}
        </Stack>
        :
        <Drawer open={openNav} onClose={handleNavClose} sx={{ '& .MuiDrawer-paper': { boxSizing: 'border-box', background: '#f4f4f4', width: '80%' } }}>
          <Box>
            <Button onClick={handleNavClose} sx={{ minWidth: 'auto', float: 'right', '&:hover': { color: '#1475e1' } }}><XSquare size={22} /></Button>
          </Box>
          {renderMenuItems()}
        </Drawer>
      }
    </>
  )
}