import React, { createContext, useState, useEffect } from 'react';


export const ThemeContext = createContext();


export const ThemeProvider = ({ children }) => {
const [mode, setMode] = useState(localStorage.getItem('theme') || 'light');


useEffect(() => {
if (mode === 'dark') {
document.documentElement.classList.add('dark');
} else {
document.documentElement.classList.remove('dark');
}
localStorage.setItem('theme', mode);
}, [mode]);


return (
<ThemeContext.Provider value={{ mode, setMode }}>
{children}
</ThemeContext.Provider>
);
};