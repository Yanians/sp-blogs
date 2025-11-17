import * as React from 'react';
import Box from '@mui/material/Box';
import { styled, alpha } from '@mui/material/styles';
import Paper, { PaperProps } from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';
import { Link as RouterLink, LinkProps } from 'react-router-dom';
import Link from '@mui/material/Link';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { ImgGallery, ImageDetails, TitleArray } from '../utils';

const ImageCover = styled('img')({
    display:'flex',
    top:0,
    left:0,
    borderTopRightRadius:8,
    borderTopLeftRadius:8,
    width: '100%',
    height: '100%',
    objectFit:'cover',
    position:'relative',
});


const InfoStyle = styled('div')(({ theme }) => ({
    position:'relative',
    height:'auto',
    top:0,
whiteSpace:'collapse',
  display: '-webkit-box',
   overflow: 'hidden',
//    color:alpha(theme.palette.grey[50],0.9),
   WebkitBoxOrient: "vertical",
   WebkitLineClamp:2,
  justifyContent: 'flex-end',
  padding:theme.spacing(0,1),
  marginTop: theme.spacing(1),
  textShadow:'1.5px 1.5px 3.5px rgba(41, 39, 39, 0.99)',
  color:`${alpha(theme.palette.grey[50], 0.99)}`,
  ...theme.applyDarkStyles({
    // fontFamily:theme.typography.fontFamilyTagline,
    fontFamily:theme.typography.fontFamilyCode,
    color:alpha(theme.palette.grey[50], 0.99),
    textShadow:'1.5px 1.5px 3.5px rgba(41, 39, 39, 0.99)',
}),
}

));  

const TitleStyle = styled(Link)<LinkProps>(({theme})=>({
  height: 44,
  overflow: 'hidden',
  WebkitLineClamp:2,
  display: '-webkit-box',
  padding:theme.spacing(0,1),
  WebkitBoxOrient: "vertical",
    ...theme.applyDarkStyles({
    fontFamily: theme.typography.fontFamilyCode,    
    color:alpha(theme.palette.success[600], 0.99),
}),
}));

const [...post ] = ImageDetails.map((image,index)=>({
   cover:ImgGallery(index + 1),
   title:TitleArray[index + 1],
   height:image.height,
   details:image.details,
}));

console.log(...post);

const Item = styled(Paper)<PaperProps>(({ theme }) => ({
  ...theme.typography.body2,
//   padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: `${alpha(theme.palette.primary[800],0.7)}`,
  }),
}));

const CardMediaStyle = styled('div',{
    shouldForwardProp:(props)=> props !== 'height',
})<{height?:number}>(({theme, height})=>({
  position: 'relative',
  paddingTop: `calc(${height}% * 4 / 3)`
}));

export default function Dashboard() {
    const theme = useTheme();
   const smDown = useMediaQuery(theme.breakpoints.down('sm'), {noSsr:true}) 
   const mdDown = useMediaQuery(theme.breakpoints.down('md'), {noSsr:true}) 
  return (
    <Box>
      <Masonry columns={smDown ? 3 : mdDown  ? 4 : 5} spacing={2}>
        { [...post].map((item, index) => {
          const latestPostLarge = index % 2 === 1 || index % 3 === 1;
          const latestPost = index === 1 || index === 2;
         return(
                <Card color="transparent" sx={{position:'relative'}} elevation={0}>
                    <CardMediaStyle height={item.height} sx={{
                            ...((latestPostLarge || latestPost) && {
                        pt: `calc(${item.height}px * 4 / 3)`,
                        '&:after': {
                            top: 0,
                            content: "''",
                            width: `${item.height}%`,
                            height: `${item.height}%`,
                            position: 'relative',
                            bgcolor: (theme) => alpha(theme.palette.grey[900], 0.72)
                        }
                        }),
                        ...(latestPostLarge && {
                        pb: {
                            xs: `calc(${item.height}px * 3 / 18)`,
                            sm: `calc(${item.height}px * 3 / 21)`,
                            md: `calc(${item.height}px * 4 / 27)`,
                            lg: `calc(${item.height}px * 1 / 80)`,
                        }
                        })
                    }}>
                            <TitleStyle 
                                            to="#"
                                    underline="hover"
                                        variant="body2"
                                        color="tertiary.500"
                                >{item.title}</TitleStyle>
                        <Item elevation={4} key={index} sx={{height:`${item.height}`, position:'relative' }} >  
                            <ImageCover 
                                alt={item.title} 
                                // srcSet={`${item.cover.replace(/..\//,'')}?w=248&fit=crop&auto=format&dpr=2 2x`}
                                // src={`${item.cover.replace(/\/images\/gallery/,'')}?w=248&fit=crop&auto=format`} />
                                srcSet={item.cover} 
                                src={item.cover} />
                        </Item> 
                    </CardMediaStyle>
                        <CardContent
                            sx={{
                                pt:`(${item.height} * 4 / 3 )`,
                                bottom: 0,
                                width: `100%`,
                                position: 'absolute'
                            }}
                            >
                                <InfoStyle color={theme.palette.mode === "dark" ? "grey.50" : "success.main"}>{item.details}</InfoStyle>
                        </CardContent>
                </Card>  
              )    
         })
        }
      </Masonry>
    </Box>
  );
}
