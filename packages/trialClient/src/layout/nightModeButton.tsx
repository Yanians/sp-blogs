
import * as React from 'react';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { IconButton, ListItemButton } from '@mui/material';
import Box from '@mui/material/Box';

export default function NightModeButton({handleChangeMode, mode}:{mode:'light'| 'dark' | any, handleChangeMode:(newMode:'light' | 'dark') => void}) {
     if(!mode) return null;
    const isDark = mode === 'dark';
  return (
        <Box sx={{flexGrow:1}}>
          <IconButton edge="end" size="medium" sx={(theme)=>{
            const backgroundColor = theme.palette.mode === 'light' 
            ? 'rgba(0, 0, 0, 0.23)' : 'rgba(255, 255, 255, 0.23)';
            const color = theme.palette.mode === 'light'
            ? theme.palette.success[900] : theme.palette.warning.mainChannel;
             return {
            backgroundColor:theme.vars 
            ? `rgba(${theme.vars.palette.common.onBackgroundChannel} / 0.23)`
            : backgroundColor,
            color:theme.vars ? `rgbar${theme.vars.palette.common.onBackgroundChannel}`:color,
            }
          }}
                onClick={()=> handleChangeMode(isDark ? 'light':'dark')}>
                  { isDark  
                    ? <LightModeIcon color={isDark ? 'danger':'inherit'} /> 
                    : <DarkModeIcon color={isDark  ? 'inherit':'danger'} />
                  }
          </IconButton>
        </Box>
  );
}
