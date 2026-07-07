import { Routes, Route } from "react-router-dom";

import Upload from "./pages/Upload";
import Viewer from "./pages/Viewer";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Upload />} />
            <Route path="/view/:id" element={<Viewer />} />
        </Routes>
    );
}