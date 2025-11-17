"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataProvider = DataProvider;
exports.useDataContext = useDataContext;
const tslib_1 = require("tslib");
const jsx_runtime_1 = require("react/jsx-runtime");
const React = tslib_1.__importStar(require("react"));
const DataContext = React.createContext(null);
function DataProvider({ content, children }) {
    return ((0, jsx_runtime_1.jsx)(DataContext.Provider, { value: content, children: children }));
}
function useDataContext() {
    const data = React.useContext(DataContext);
    if (!data) {
        throw new Error('Could not find the data from SSR, make sure thet component was Wrapped in a DataProvider');
    }
    return data;
}
