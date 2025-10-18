// src/components/ui/Navbar.tsx
import { Link } from "react-router-dom";
import { auth } from "../../auth/auth";

export default function Navbar() {
    const isAdmin = auth.isAuthenticated() && auth.hasRole("ROLE_ADMIN");
    const homeHref = isAdmin ? "/admin/home" : "/";

    return (
        <header className="sticky top-0 z-10 border-b border-gray-200 bg-gradient-to-r from-slate-900 to-slate-800">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
                {/* 여기만 교체 */}
                <Link to={homeHref} className="text-white text-lg font-bold">굿바이-싱글 : 관리자페이지</Link>
            </nav>
        </header>
    );
}
