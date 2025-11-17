
import * as React from 'react';

import { useParams, useLocation } from 'react-router-dom';
import Footer  from './Footer';
import Root from './Root';
import Header from './Header';
import Home from '../components/Home';
import GettingStarted from '../blog/components/GettingStarted';
import MainRoute from "../routes/MainRoute";
import DataDeletionStatus from '../components/dataDeletionpage';
import Page404 from "../components/Page404";
import CarouselSlick from '../blog/components/CarouselSlick';
import { Routes, Route, } from 'react-router-dom';
import  BlogsOverview  from '../blog/components/BlogsOverview';
import Authentication from '../redirect';
import EdgeSideBar from './EdgeSidebar';
import Content from './Content';

import { styled  } from "@mui/material/styles";

import BlogDetail from '../blog/components/BlogDetails';
import Profile from '../blog/components/pages/ProfilePage';
import Registration from '../authentication/Register';
import PhotographyImage from '../components/PhotographyGrid';
import { useDataContext, SSRDATA } from '../blog/dataProvider';
// import DynamicComponent from '../components/DynamicComponent';

const AuthenticationWrapper = styled('div')(({theme})=>({
   '& .body, .html ':{
      margin: 0,
    padding: 0,
    height: '100%',
   },

   '& .registration-container':{
    display: 'table',
    width: '50%',
    margin: '0 auto',
    height: '100vh',
    }, 
  '& .registration-content': {
    display: 'table-cell',
    verticalAlign: 'middle',
    textAlign: 'center',
  }
}));

type FileEntry = {
  name:string;
  path:string;
  route:string;
  children?:FileEntry[];
}

export default function Layout() {
  // const [ files, setFiles ] = React.useState<any[]>([]);
  const sSrData:SSRDATA = useDataContext();
  if(!Array.isArray(sSrData)){
      console.warn('Expected Array but got: ',sSrData);
      return [];
  }

  // React.useEffect(()=>{
  //   fetch('api/files')
  //   .then((response)=>response.json())
  //   .then((data)=>setFiles(data));
  // },[]);

const location = useLocation();

if(location.pathname.includes('/authentication')){

  return(
    <AuthenticationWrapper>
      <div className="html">
        <div  className="body">
          <div className="registration-container">
              <div className="registration-content">
                <Routes>
                  <Route path="authentication" element={<Registration />} />
                </Routes>
              </div>
          </div>
        </div>
      </div> 
    </AuthenticationWrapper>
  )
}

   const DynamicComponent = ({ componentPath }: { componentPath: string }) => {
 
            if(componentPath){
              console.log("Inside Dynamic Component: ", componentPath);
                const Component = React.lazy(() => import(/* webpackInclude: /\.tsx$/ */ `..${componentPath}`));                
                 return (
                      <React.Suspense fallback={<div>Loading...</div>}>
                        <Component />
                      </React.Suspense>
                 );          
            }
     // Use React.lazy to dynamically import the component
   };

   

   const generateRoutes = (entries:FileEntry[] = [], basePath = ''): any => {
     if(!Array.isArray(entries)) return []; // thrown an error

          return entries.flatMap((entry)=> {

              if(entry.children && Array.isArray(entry.children)) {
                  return generateRoutes(entry.children, `${basePath}/${entry.name}`);
              }
                 const pathName = `${entry.name.replace(/\.[^/.]+$/,'')}`;
                const routePath = `${basePath.replace(entry.path, '').replace(/\\/g, '')}`;
            const componentPath = `${routePath}/${pathName}`;
          if(entry.name && entry.path){
                return (
                  <Route 
                  key={entry.name} 
                  path={routePath} 
                  element={<DynamicComponent componentPath={componentPath} /> } />
                )
          }
      })
   }

  return (
            <Root>
                {/* Sticky Header */}
              <Header />       
               <EdgeSideBar />
               <Content>
                  <Routes>
                    {/* {generateRoutes(files)} */}
                    <Route index path="/" element={<MainRoute />} />
                        <Route path="home" element={<Home />} />
                        {/* <Route path="documentation" element={<Documentation />} /> */}
                              <Route path="blogs" element={<GettingStarted sSrData={sSrData} />}>
                                  <Route path=":blogsId" element={<BlogsOverview sSrData={sSrData} />}>
                                    <Route path=":name/:profile" element={<Profile sSrData={sSrData} />} />
                                  </Route>  
                                  <Route path=":title/:searchId" element={<BlogDetail />} />  
                              </Route>
                        <Route path="*" element={<Page404 />} />
                    <Route path="data-deletion-status" element={<DataDeletionStatus />} />
                  </Routes>
               </Content>
                <Footer />
            </Root>
  );
};
