import * as React from 'react';
import NavHeader from './navHeader';
import MainContent from './content';
import PersistentDrawerLeft from './drawer';
import { styled } from '@mui/material/styles';

const Main = styled('main')(( { theme })=>({
   marginLeft:theme.spacing(2),
   marginRight:theme.spacing(2),
}));
export default function Layout({children}:{children:React.ReactNode}){

  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = (e:boolean)=>{
        setOpen(e);
  }

  const handleDrawerClose=(e:boolean)=>{
     setOpen(e);
  }
 
    return(
       <Main>
          <NavHeader open={open} handleDrawerOpen={(e) =>handleDrawerOpen(e)}/>
             <PersistentDrawerLeft open={open} handleDrawerClose={(e) => handleDrawerClose(e)} />
               <MainContent open={open}>
                  {children}
               </MainContent>
       </Main>
    )
}