import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useDebounce } from "react-use";
import LandingLayout from "./layouts/LandingLayout";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login.jsx";

function App() {
    const [searchText, setSearchText] = useState('');
    const [debouncedSearchText, setDebouncedSearchText] = useState('');

    useDebounce(() => {
        setDebouncedSearchText(searchText);
    }, 500, [searchText]);

    return (
        <Router>
        <Routes>
            <Route path="/" element={
                <LandingLayout>
                    <LandingPage searchText={searchText} setSearchText={setSearchText} debouncedSearchText={debouncedSearchText}/>
                </LandingLayout>
            }/>
            <Route path="/login" element={<Login />} />
        </Routes>
        </Router>
    );
}

export default App;
