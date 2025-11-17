
import * as React from 'react';
import { Content as Contents, InsetContainer, } from "../mui-treasury/layout-core-v5";

import Container from '@mui/material/Container';
import { InsetSidebar } from '../mui-treasury/layout-core-v5';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useMediaQuery} from '@mui/system';
import { useTheme } from '@mui/material/styles';
import { styled } from '@mui/material/styles';
import withTextStyles from '../components/lib/WithTextStyles';
import { authored } from '../blog/components/LayoutBlog';
import { Avatar, ButtonGroup, Button, Stack, } from '@mui/material';
import Typography from '@mui/material/Typography';
import { useDataContext } from '../blog/dataProvider';

const Root = styled('div')(({theme})=>({
   // flexGrow:1,
   display:'flex',
   '& .MuiContainer-root':{
      paddingLeft:6,
      paddingRight:6,
      width:'auto',
      [theme.breakpoints.down('sm')]: {
         marginLeft:0,
         paddingRight:10,
         paddingLeft:10
      }
   }
}))

type CONTENTPROPS = {
   children:React.ReactNode;
   sSrData?:any;
};
// props:CONTENTPROPS
export default function Content({children}:{children:React.ReactNode}){
//  const { children, sSrData } = props;
const sSrData = useDataContext();
 const theme = useTheme();
 const { blogsId } = useParams();
const location = useLocation();
const Navigate = useNavigate();
 console.log(blogsId);
 const smDown = useMediaQuery(theme.breakpoints.down('sm'),{noSsr:true})
  
    return (
          <Root>
            <Contents sx={{bgcolor:'background.paper'}}>
            <InsetContainer sx={{
                   width:50,
                   marginTop:2,
                   marginLeft:0,
                   marginRight:0,
                  }}
                rightSidebar={
                  <InsetSidebar anchor='right' sx={{
                       width:290,
                       marginLeft:0,
                       marginRight:'calc(-120px - 40px)',
                       }}>

                         {sSrData?.map((item: {image:string, title:string, tags: any | null | undefined; authors: any[]; },index: any): any =>{
                           if(location.pathname.includes("/news") 
                              || location.pathname.includes("/home")
                              || location.pathname.includes("/tooling")
                              || location.pathname.includes("/management")
                              || location.pathname.includes("/projects")
                              || location.pathname.includes("/documentation")
                           ){
                              return null;
                          };
                          const firstUniqueTag = [...new Set(item.tags.filter(Boolean))][0];
                           return smDown ? null :location.pathname.includes('/documentation') ? null :
                              (
                              <ButtonGroup fullWidth size='small'
                                 orientation="vertical"
                                 aria-label="Vertical button group"
                                 variant="text"
                              >
                                       <Button size="small" key={index + 1} startIcon={
                                             <Avatar sizes='small' src={`/${item.image}`}
                                                sx={{width:20,height:20}} variant='square' />
                                       } onClick={()=>
                                          Navigate(`blogs/${item.title}/searchId`)
                                       } >
                                          <Typography align='left' fontSize={'small'} component="div" noWrap sx={{flexGrow:1}}>
                                              {item.tags.filter((tag:string)=>!!tag).map((tags:string)=>tags)}
                                          </Typography>   
                                        </Button>
                              </ButtonGroup>
                              )
                            })
                        }
                  </InsetSidebar> 
                }>
                   <Container disableGutters maxWidth={'xl'}>
                      {children}
                   </Container>
                  
                </InsetContainer>
            </Contents>
         </Root>
   )  
}
