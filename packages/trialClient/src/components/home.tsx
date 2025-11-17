import * as React from 'react';
import { Outlet } from 'react-router-dom';
export default function Home(){
    
    return(
        <>
        <div style={{color:'red',}}>
          <strong>
            This is the link for homepage
         </strong>     
        </div>
         <Outlet />
        </>
    )
};

