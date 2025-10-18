// App.tsx
import { Routes, Route, useLocation } from "react-router-dom";
import RequireAuth from "./components/RequireAuth";
import AdminHome from "./pages/AdminHome";
import AdminLogin from "./pages/AdminLogin";
import CreateSurvey from "./pages/SurveyBuilder";
import SurveyList from "./components/survey/SurveyList.tsx";
import Navbar from "./components/ui/Navbar";
import GuestNavbar from "./components/ui/GuestNavbar";
import SurveyRunner from "./pages/SurveyRunner";
import Home from "./pages/Home";
import SurveyDetail from "./pages/SurveyDetail";
import About from "./pages/About.tsx";
import Survey from "./pages/Survey.tsx";
import Contact from "./pages/Contact.tsx";

export default function App() {
    const location = useLocation();
    const path = location.pathname;

    // ✅ 관리자 구간만 Navbar
    const isAdminPage =
        path.startsWith("/admin") || path.startsWith("/surveys/new");

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
            {isAdminPage ? <Navbar /> : <GuestNavbar />}

            <main className="mx-auto max-w-5xl px-4 py-8">
                <Routes>
                    {/* 공개 라우트 */}
                    <Route path="/" element={<Home />} />
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/surveys" element={<SurveyList />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/survey" element={<Survey />} />
                    <Route path="/contact" element={<Contact />} />

                    {/* 참여/제출 페이지 */}
                    <Route path="/surveys/:id/run" element={<SurveyRunner />} />
                    <Route path="/run" element={<SurveyRunner />} />
                    <Route path="/surveys/:id" element={<SurveyDetail />} />

                    {/* 보호 라우트 (ADMIN 전용) */}
                    <Route element={<RequireAuth requiredRole="ROLE_ADMIN" />}>
                        <Route path="/admin/home" element={<AdminHome />} />
                        <Route path="/surveys/new" element={<CreateSurvey />} />
                    </Route>

                    {/* 기타 */}
                    <Route path="/403" element={<div className="p-6 text-gray-600">권한이 없습니다.</div>} />
                    <Route path="*" element={<div className="p-6 text-gray-600">페이지가 없습니다.</div>} />
                </Routes>
            </main>
        </div>
    );
}
