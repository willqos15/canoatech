
import './App.css'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useLayoutEffect } from 'react'

import FooterBar from './components/footerbar'
import Navbar from './components/navbar'
import WhatsFixed from './components/whatsfixed'

import MainContent from './Main/MainContent'
import ProjectDetails from './Main/ProjectDetails'

function ScrollToTop() {
    const { pathname } = useLocation();

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />

            <Navbar />

            <Routes>
                <Route path="/" element={<MainContent />} />
                <Route path="/:slug" element={<ProjectDetails />} />
            </Routes>

            <WhatsFixed />
            <FooterBar />
        </BrowserRouter>
    )
}

export default App
