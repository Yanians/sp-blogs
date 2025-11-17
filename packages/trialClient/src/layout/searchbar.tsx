
import * as React from 'react';
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import { justifyContent } from '@mui/system';
import { brandingDarkThemes as darkTheme } from '../utils/brandingTheme';

const ButtonSearchWrapper = styled('button')(({ theme }) => [
 {
  display:'flex',
  alignItems:'center',
  minHeight:32,
  minWidth:32,
  margin:0,
  position: 'relative',
  paddingLeft:theme.spacing(1),
  gap:'6px',
  [theme.breakpoints.only('xs')]:{
   backgroundColor:'transparent',
   padding:0,
   justifyContent:'center',
   '& > *:not(.MuiSvgIcon-root)':{
    display:'none',
   }
  },
  borderRadius: (theme.vars||theme).shape.borderRadius,
  backgroundColor: alpha(darkTheme.palette.grey[500], 0.9),
  color:(theme.vars||theme).palette.secondary.dark,
  border:`1px solid ${(theme.vars||theme).palette.grey[50]}`,
  '&:hover': {
        background: alpha(theme.palette.grey[50], 0.9),
        borderColor: (theme.vars || theme).palette.grey[300],
        boxShadow: 'none',
  },
   '&:focus-visible': {
        outline: `3px solid ${alpha(theme.palette.primary.main, 0.5)}`,
        outlineOffset: '1px',
  },
  cursor:'pointer',
  transitionProperty:'all',
  transitionDuration:'150ms',
  boxShadow:`hsl(200, 0%, 100%) 0 1px 0 inset, ${alpha(theme.palette.grey[100], 0.4)} 0 -1px 0 inset, ${alpha(theme.palette.grey[200], 0.5)} 0 1px 2px 0`,
  fontFamily:theme.typography.fontFamilyCode,
  fontSize:theme.typography.pxToRem(14),
  
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(1),
    width: 'auto',
  },
},
theme.applyDarkStyles({
      backgroundColor: alpha(theme.palette.info[700], 0.9),
      borderColor: alpha(theme.palette.grey[50], 0.9),
      boxShadow: `${alpha(theme.palette.primaryDark[900], 0.9)} 0 1px 0 inset, ${(theme.vars || theme).palette.common.black} 0 -1px 0 inset, ${(theme.vars || theme).palette.common.black}  0 1px 1px 1px`,
      '&:hover': {
        background: (theme.vars || theme).palette.grey[50],
        borderColor: (theme.vars || theme).palette.grey[50],
        boxShadow: 'none',
      },
    }),
]);

 const SearchLabel = styled('span')(({ theme }) => ({
    marginRight: 'auto',
    marginBottom: '1px', // optical alignment
    color: (theme.vars || theme).palette.text.secondary,
    lineHeight: 1,
  }));

  const Shortcut = styled('kbd')(({ theme }) => {
      return {
        all: 'unset',
        fontSize: theme.typography.pxToRem(12),
        fontWeight: 'bold',
        lineHeight: '19px',
        marginLeft: theme.spacing(0.5),
        border: `1px solid ${(theme.vars || theme).palette.grey[200]}`,
        backgroundColor: '#FFF',
        padding: theme.spacing(0, 0.5),
        borderRadius: 7,
        ...theme.applyStyles('dark',{
          borderColor: (theme.vars || theme).palette.grey[600],
          backgroundColor: (theme.vars || theme).palette.error.contrastText,
        }),
      };
    });

export default function SearchBar(){
  const macOS = window.navigator.platform.toUpperCase().includes('MAC');
    return(
        <>
         <ButtonSearchWrapper>
          <SearchIcon sx={(theme)=>{
            const color = theme.palette.mode === 'light' 
            ? theme.palette.success[900] : theme.palette.warning[900];
          return {
            color,
          }
          
            }} />
            <SearchLabel>Search anything</SearchLabel>
              <Shortcut aria-hidden="true">
              {macOS ? '⌘' : 'Ctrl+'}K
              </Shortcut>
          </ButtonSearchWrapper>
        </>
    )
}