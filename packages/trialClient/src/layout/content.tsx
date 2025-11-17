import { styled } from '@mui/material/styles';
// import Typography from '@mui/material/Typography';
import* as React from 'react';
import { DrawerHeader, drawerWidth } from './drawer';

const Main = styled('section', { shouldForwardProp: (prop) => prop !== 'open' })<{
  open?: boolean;
}>(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(1),
  marginTop:10,
  transition: theme.transitions.create('margin', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginLeft: `100% -${drawerWidth}px`,
  variants: [
    {
      props: ({ open }) => open,
      style: {
        transition: theme.transitions.create('margin', {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
        marginLeft: theme.spacing(25),
      },
    },
  ],
}));

export default function MainContent({open,children}:{open:boolean,children:React.ReactNode }){
    return(
        <Main open={open}>
                {children}
        </Main>  
    )
}