import React, { useEffect } from 'react'
import { assets } from "../assets/assets";

const DarkLight = ({ theme, setTheme }) => {

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('theme', theme)
    }, [theme])

    return (
        <>
            <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-8 h-8 flex items-center justify-center border border-gray-500 rounded-full"
            >
                {theme === 'dark' ? assets.sun_icon : assets.moon_icon}
            </button>

        </>
    )
}
export default DarkLight;