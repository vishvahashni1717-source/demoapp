import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from "./Layout";
import About_Us from "./About_Us";
import Contact from "./Contact";
import Home from "./Home";
export default function App13() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="Home" element={<Home />} />
                    <Route path="About_Us" element={<About_Us />} />
                    <Route path="Contact" element={<Contact />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}


