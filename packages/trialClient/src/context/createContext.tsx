
import * as React from 'react';

interface CONTEXTPROPS {
 open?:boolean;
};

const TrialContext = React.createContext<CONTEXTPROPS | null>({});

export function ContextProvider({content, children}:{content:any,children:React.ReactNode}){
    return (
        <TrialContext.Provider value={content}>
             {children}
        </TrialContext.Provider>
    )
};

export function useTrialContext(){
    const data = React.useContext(TrialContext);
    if(!data){
        throw new Error(
            `Could not find the trial data context: make sure that components Wrapped in a DataProvider`
        );
    }
    return data;
}
