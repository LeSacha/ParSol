import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./Pages/HomePage/HomePage";
import NotFoundPage from "./services/interface/utils/NotFoundPage";
import NavBar from "./components/NavBar/NavBar";
import CarpoolingListPage from "./Pages/Carpooling/CarpoolingListPage";
import CarpoolingDetailsPage from "./Pages/Carpooling/CarpoolingDetailsPage";
import Outings from "./Pages/Outings/Outings";
import FooterComponent from "./components/Footer/Footer";
import Tutoring from "./Pages/Tutoring/TutoringPage";
import Ads from "./Pages/Ads/Ads";
import CarpoolingNewPage from "./Pages/Carpooling/CarpoolingNewPage";
import CarpoolingModifyPage from "./Pages/Carpooling/CarpoolingModifyPage";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import Connection from "./Pages/Authentication/Connection";

import ChoicePage from "./Pages/Authentication/ChoicePage";
import FirstPage from "./Pages/Authentication/FirstPage";
import AccountCreation from "./Pages/Authentication/AccountCreation";
import ForgottenPassword from "./Pages/Authentication/ForgottenPassword";

function App() {
    return (
        <>
            <NavBar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/carpooling" element={<CarpoolingListPage />} />
                <Route path="/carpooling/new" element={<CarpoolingNewPage />} />
                <Route
                    path="/carpooling/details/:id"
                    element={<CarpoolingDetailsPage />}
                />
                <Route
                    path="/carpooling/modify/:id"
                    element={<CarpoolingModifyPage />}
                />
                <Route path="/outings" element={<Outings />} />
                <Route path="/tutoring" element={<Tutoring />} />
                <Route path="/ads" element={<Ads />} />
                <Route path="*" element={<NotFoundPage />} />
                <Route path="/authentication" element={<FirstPage />} />
                <Route
                    path="/authentication/ChoicePage"
                    element={<ChoicePage />}
                />

                <Route
                    path="/authentication/AccountCreation"
                    element={<AccountCreation />}
                />
                <Route
                    path="/authentication/Connection"
                    element={<Connection />}
                />
                <Route
                    path="/authentication/ForgottenPassword"
                    element={<ForgottenPassword />}
                />
            </Routes>
            <FooterComponent />
            <ReactQueryDevtools initialIsOpen={false} />
        </>
    );
}

export default App;
