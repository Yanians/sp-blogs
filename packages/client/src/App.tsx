
import * as React from "react";
import ClientOnly from "./clientOnly";
import Layout from './layout/Layout';
import ThemeConfig from "./utils";
import LoaderCss from "./components/Loader";
import { AuthProvider, } from './AuthContext';
import { DataProvider,SSRDATA } from './blog/dataProvider';

const sx = { minWidth: { sm: 160 } };

const App=({sSrData, nonce}:{sSrData:SSRDATA, nonce:any}) => {

   if(module.hot){
      module.hot.accept();
   }
   
   return (
          <ClientOnly>
            <DataProvider content={sSrData}>
               <AuthProvider>
                     <ThemeConfig nonce={nonce}>
                        <React.Suspense fallback={<LoaderCss />}>
                           <Layout />
                        </React.Suspense>  
                     </ThemeConfig>
               </AuthProvider>
            </DataProvider>
          </ClientOnly>
       );
}
   export default App;
