import {Route, Routes} from "react-router";
import LoginPage from "@/pages/LoginPage.tsx";
import Home from "@/pages/Home.tsx";
import RegisterPage from "@/pages/RegisterPage.tsx";
const App = () => {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage/>} />,
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/" element={<Home/>} />
        </Routes>
    )
}
export default App;
