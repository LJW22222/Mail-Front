import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
    const base = "px-3 py-2 rounded-md text-sm font-medium";
    const cls = ({ isActive }: { isActive: boolean }) =>
        isActive
            ? `${base} bg-white text-gray-900`
            : `${base} text-gray-200 hover:bg-white/10`;

    return (
        <header className="sticky top-0 z-10 border-b border-gray-200 bg-gradient-to-r from-slate-900 to-slate-800">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
                {/* 왼쪽: 로고 이미지 + 텍스트 */}
                <div className="flex items-center gap-3">
                    <Link to="/" className="flex items-center gap-2">
                        {/* 로고 이미지 자리 */}
                        <div className="w-10 h-10 rounded-full bg-white overflow-hidden flex items-center justify-center">
                            <img
                                src="/src/assets/caffeIMG.jpg"
                                alt="굿바이 싱글 로고"
                                className="w-10 h-10 object-cover"
                            />
                        </div>
                        <span className="text-white text-lg font-bold">굿바이-싱글</span>
                    </Link>
                </div>

                {/* 오른쪽: 메뉴 */}
                <div className="flex gap-1">
                    <NavLink to="/" className={cls}>
                        홈
                    </NavLink>
                    <NavLink to="/survey" className={cls}>
                        설문지 목록
                    </NavLink>
                    <NavLink to="/about" className={cls}>
                        소개
                    </NavLink>
                    <NavLink to="/contact" className={cls}>
                        문의
                    </NavLink>
                </div>
            </nav>
        </header>
    );
}
