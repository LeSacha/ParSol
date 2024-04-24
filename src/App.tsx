import { Route, Routes, redirect, useNavigate } from "react-router-dom";
import "./App.css";

import Outings from "./Pages/Outings/Outings";
import OutingsDetails from "./Pages/Outings/OutingsDetails";
import OutingsAdd from "./Pages/Outings/OutingsAdd";

import "./App.css";
import HomePage from "./Pages/HomePage/HomePage";
import NotFoundPage from "./services/interface/utils/NotFoundPage";
import NavBar from "./components/NavBar/NavBar";
import CarpoolingListPage from "./Pages/Carpooling/CarpoolingListPage";
import CarpoolingDetailsPage from "./Pages/Carpooling/CarpoolingDetailsPage";
import FooterComponent from "./components/Footer/Footer";
import Tutoring from "./Pages/Tutoring/TutoringPage";
import Ads from "./Pages/Ads/Ads";
import TutoringDetailPage from "./Pages/Tutoring/TutoringDetailPage";
import TutoringNewAddPage from "./Pages/Tutoring/TutoringNewAddPage";
import AdsCreatePage from "./Pages/Ads/AdsCreatePage";
import AdsDetailsPage from "./Pages/Ads/AdsDetailsPage";
import AdsModifyPage from "./Pages/Ads/AdsModifyPage";
import AdsResponse from "./Pages/Ads/AdsResponse";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import CarpoolingNewPage from "./Pages/Carpooling/CarpoolingNewPage";
import CarpoolingModifyPage from "./Pages/Carpooling/CarpoolingModifyPage";

import MyOutings from "./Pages/Outings/MyOutings";
import MyOutingsModify from "./Pages/Outings/MyOutingsModify";
import Mailbox from "./Pages/messaging/Mailbox";
import Chat from "./Pages/messaging/Chat";

import Connection from "./Pages/Authentication/Connection";

import ChoicePage from "./Pages/Authentication/ChoicePage";
import FirstPage from "./Pages/Authentication/FirstPage";
import AccountCreation from "./Pages/Authentication/AccountCreation";
import ForgottenPassword from "./Pages/Authentication/ForgottenPassword";
import FormParentPage from "./Pages/Authentication/FormParentPage";
import AddChildren from "./Pages/Authentication/AddChildren";
import { useContext, useEffect } from "react";
import { UserContext } from "./contexts/userContext";
import { useQuery } from "@tanstack/react-query";
import { getMe } from "./services/api/user";

function App() {
    const navigate = useNavigate();
    const { data, isSuccess } = useQuery({
        queryKey: [`userMe`],
        queryFn: () => getMe(),
        enabled:(localStorage.getItem("accessToken")!==null || localStorage.getItem("refreshToken")!==null)        
    });
    console.log(data);

    // useEffect(() => {
    //     if (!isSuccess) {
    //         navigate("/authentication/signin");
    //     }
    //     else {
    //         navigate("/");
    //     }
    // }, [isSuccess]);

    return (
        <div className="h-screen flex flex-col">
            {!isSuccess ? (
                <Routes>
                    {" "}
                    <Route path="/authentication" element={<FirstPage />} />
                    <Route
                        path="/authentication/ChoicePage"
                        element={<ChoicePage />}
                    />
                    <Route
                        path="/authentication/signup/:role"
                        element={<AccountCreation />}
                    />
                    <Route
                        path="/authentication/signin"
                        element={<Connection />}
                    />
                    <Route
                        path="/authentication/ForgottenPassword"
                        element={<ForgottenPassword />}
                    />
                    <Route
                        path="/authentication/FormParent"
                        element={<FormParentPage />}
                    />
                    <Route
                        path="/authentication/addChildren"
                        element={<AddChildren />}
                    />
                    <Route path="*" element={<Connection />}  /> 

                </Routes>
            ) : (
                 <UserContext.Provider value={data}>
                    <NavBar />
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route
                            path="/carpooling"
                            element={<CarpoolingListPage />}
                        />
                        <Route
                            path="/carpooling/new"
                            element={<CarpoolingNewPage />}
                        />
                        <Route
                            path="/carpooling/details/:id"
                            element={<CarpoolingDetailsPage />}
                        />
                        <Route
                            path="/carpooling/modify/:id"
                            element={<CarpoolingModifyPage />}
                        />
                        <Route path="/outings" element={<Outings />} />
                        <Route path="/outings/add" element={<OutingsAdd />} />
                        <Route
                            path="/outings/myOutings"
                            element={<MyOutings />}
                        />
                        <Route
                            path="/outings/myOutings/:idMyOuting"
                            element={<MyOutingsModify />}
                        />
                        <Route
                            path="/outings/:idOuting"
                            element={<OutingsDetails />}
                        />
                        <Route path="/tutoring" element={<Tutoring />} />
                        <Route
                            path="/tutoring/details/:idTutoring"
                            element={<TutoringDetailPage />}
                        />
                        <Route
                            path="/tutoring/add"
                            element={<TutoringNewAddPage />}
                        />
                        <Route path="/ads" element={<Ads />} />
                        <Route
                            path="/ads/createAds"
                            element={<AdsCreatePage />}
                        />
                        <Route
                            path="/ads/modifyAds"
                            element={<AdsModifyPage />}
                        />
                        <Route
                            path="/ads/adsdetails/:idAd"
                            element={<AdsDetailsPage />}
                        />
                        <Route
                            path="/ads/adsresponse/:idAd"
                            element={<AdsResponse />}
                        />
                        <Route path="/mailbox" element={<Mailbox />} />
                        <Route path="/mailbox/chat" element={<Chat />} />
                        <Route path="*" element={<NotFoundPage />} /> 

                    </Routes>
                    <FooterComponent />
                    </UserContext.Provider>
            )}
            <ReactQueryDevtools initialIsOpen={false} />
        </div>
    );
}

export default App;
