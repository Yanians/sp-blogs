
import * as React from 'react';

export interface SSRDATA {
title?:string;
description?:string;
authors?:[];
tags?:[];
date?:string;
[key:string]:any;
}

const DataContext = React.createContext< SSRDATA | null >(null);

interface contentProps {
    content:SSRDATA;
   children:React.ReactNode;
}

export function DataProvider({content, children}:contentProps){
        return(
            <DataContext.Provider value={content}>
                 {children}
            </DataContext.Provider>
        )
    }

    export function useDataContext(){
        const data = React.useContext(DataContext);
        if(!data){
            throw new Error(
                'Could not find the data from SSR, make sure thet component was Wrapped in a DataProvider'
            )
        }
        return data;
    }

