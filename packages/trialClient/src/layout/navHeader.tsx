import * as React from 'react';
import { styled, useColorScheme, useTheme, alpha } from '@mui/material/styles';
import MuiAppBar, { AppBarProps as MuiAppBarProps } from '@mui/material/AppBar';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import ButtonGroup from '@mui/material/ButtonGroup';
import Typography from '@mui/material/Typography';
import SearchBar from './searchbar';
import { useChangeTheme } from '../utils/themeConfig';
// import { useColorSchemeShim, useChangeTheme } from '../utils';
import { drawerWidth } from './drawer';
import NightModeButton from './nightModeButton';
import WithFont from '../../../client/src/components/lib/WithTextStyles';
import { brandingLightThemes as lightTheme, brandingDarkThemes as darkTheme } from '../utils/brandingTheme';


// const TextComponent = WithFont;
interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})<AppBarProps>(({ theme }) => ({
  marginTop:theme.spacing(2),
  transition: theme.transitions.create(['margin', 'width'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        width: `calc(100% - ${drawerWidth}px)`,
        marginLeft: `${drawerWidth}px`,
        transition: theme.transitions.create(['margin', 'width'], {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const navItems = ['Home', 'About', 'Contact'];

export default function NavHeader(
  { open, handleDrawerOpen }:
  { open: boolean, handleDrawerOpen:(t:boolean)=>void}){

     const [anchorEl, setAnchorEl] = React.useState(null)
     const { mode, systemMode, setMode, } = useColorScheme();
     const nextMode = mode === 'dark' ? 'light' : 'dark';;
      
      const dispatch = useChangeTheme();

      const handleDrawerOpens=()=>{
         handleDrawerOpen(true);
      }

     const handleClick = (event:any) => {
         console.log(event.currentTarget);
         setMode(nextMode);
       dispatch({type:'CHANGE',payload:{paletteMode:nextMode}})
    };
    const theme = useTheme();
    return(
         <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            <AppBar position="static" open={open}>
              <Toolbar>
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  onClick={handleDrawerOpens}
                  edge="start"
                  sx={[
                    {
                      mr: 2,
                    },
                    open && { display: 'none' },
                  ]}
                >
                  <MenuIcon />
                </IconButton>

                  <Box sx={{flexGrow:1}}>
                    <Typography component="div" variant="h6" noWrap>
                      Persisten Drawer
                    </Typography>
                  </Box>  

                  <Box sx={{flexGrow:1}}>
                    <SearchBar />
                  </Box>

                  <Box sx={{flexGrow:1}} />
                  <Box sx={{ flexGrow:1,display: { xs:'none', sm: 'none', md: 'block' } }}>
                   <ButtonGroup 
                     variant="outlined" aria-label="Basic button group" color="secondary">
                        {navItems.map((item) => (
                          <Button 
                          sx={{ 
                              textAlign: 'center',
                              color:alpha((lightTheme.vars || theme).palette.primaryDark[900],.99),   
                            }}
                          >
                            {item}
                          </Button>
                         ))}
                   </ButtonGroup>   
                  </Box>

                   <Box sx={{glexGrow:1}}>
                      <NightModeButton handleChangeMode={handleClick} mode={mode}/>
                   </Box>      
              </Toolbar>
            </AppBar>
       </Box>
    );
}
