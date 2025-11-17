
import * as React from 'react';

import { 
  ThemeProvider, 
  StyledEngineProvider, 
  createTheme,
  Experimental_CssVarsProvider as CssVarsProvider,
  extendTheme,
  createColorScheme,
  PaletteColorOptions,
 } from  '@mui/material/styles';
import { deepmerge } from '@mui/utils';
import { 
    getDesignTokens, 
    getThemedComponent, 
    getThemedComponents, 
    getMetaThemeColor 
} from './brandingTheme';
import { typography } from '@mui/system';
import CssBaseline from '@mui/material/CssBaseline';
import useLocalStorageState from '@mui/utils/useLocalStorageState';
import useMediaQuery from '@mui/material/useMediaQuery';


export function useColorSchemeShim() {
    const [mode, setMode] = useLocalStorageState('mui-mode', 'system');
    const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)', { noSsr: true });
    const systemMode = prefersDarkMode ? 'dark' : 'light';
  
    return {
      mode,
      systemMode,
      setMode,
    };
  }
  
interface DISPATCHPROPS {
    [key:string]: string;
}

interface themeProps{
  dense?:boolean;
  direction?:string;
  paletteColors?: any;
  spacing?:number;
  paletteMode?:string;
};


const themeInitialOptions:themeProps = {
    dense: false,
    direction: 'ltr',
    paletteColors: {},
    spacing: 8, // spacing unit
    paletteMode: 'light',
  };

export default function ThemeConfig({children}:{children:React.ReactNode}){
       
      const [themeOption, dispatch] = React.useReducer((state:any, action:any) => {
        switch (action.type) {
          case 'CHANGE':
            // No value changed
            if (
              (!action.payload.paletteMode || action.payload.paletteMode === state.paletteMode) &&
              (!action.payload.direction || action.payload.direction === state.direction) &&
              (!action.payload.paletteColors || action.payload.paletteColors === state.paletteColors)
            ) {
              return state;
            }
    
            return {
              ...state,
              paletteMode: action.payload.paletteMode || state.paletteMode,
              direction: action.payload.direction || state.direction,
              paletteColors: action.payload.paletteColors || state.paletteColors,
            };
          default:
            throw new Error(`Unrecognized type ${action.type}`);
        }
      }, themeInitialOptions);


    const theme = React.useMemo(() => {
       const { palette: lightPalette, typography, ...designTokens } = getDesignTokens('light');
       const { palette: darkPalette } = getDesignTokens('dark');
      
        const themeOption = {
          colorSchemes: {
            light: {
              palette: lightPalette,
            },
            dark: {
              palette: darkPalette,
            },
          },
          ...designTokens,
          typography: deepmerge(typography, {
            h1: {
              ':where([data-mui-color-scheme="dark"]) &': {
                color: 'var(--muidocs-palette-common-white)',
              },
            },
            h2: {
              ':where([data-mui-color-scheme="dark"]) &': {
                color: 'var(--muidocs-palette-grey-100)',
              },
            },
            h5: {
              ':where([data-mui-color-scheme="dark"]) &': {
                color: 'var(--muidocs-palette-primary-300)',
              },
            },
          }),
          ...getThemedComponents(),
        };
        let trialTheme = createTheme({
            cssVariables: {
              cssVarPrefix: 'tres-paylas-theme',
              colorSchemeSelector: 'data-mui-color-scheme',
            },
            ...themeOption,
            //@ts-ignore
              props: {
              MuiBadge: {
                overlap: 'rectangular',
              },
            },
            components: {
              MuiCssBaseline: {
                defaultProps: {
                  // TODO: Material UI v6, makes this the default
                  enableColorScheme: true,
                },
              },
            },
          });
          trialTheme = deepmerge(trialTheme, getThemedComponents());
          return trialTheme;
    },[typography]
);   
    return(
        <ThemeProvider theme={theme}colorSchemeStorageKey="mui-trial-mode" >
          <DispatchContext.Provider value={dispatch}>
            <CssBaseline enableColorScheme />
             {children}
          </DispatchContext.Provider>
        </ThemeProvider>
    )
}

export const DispatchContext = React.createContext<DISPATCHPROPS | any>(() => {
      throw new Error('Forgot to wrap component in `ThemeProvider`');
      {}
    });

export function useChangeTheme() {
    const dispatch = React.useContext(DispatchContext);
    return React.useCallback((options: any) => dispatch({ type: 'CHANGE', payload: options }), [dispatch]);
}