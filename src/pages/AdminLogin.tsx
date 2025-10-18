import { useLocation, useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
import Button from "../components/ui/Button";
import Card, { CardBody, CardHeader } from "../components/ui/Card";
import Input from "../components/ui/Input";
import { apiFetch } from "../libs/api.ts";
import { auth } from "../auth/auth";

function getXsrfToken() {
    // Spring CookieCsrfTokenRepository.withHttpOnlyFalse() 기준 쿠키 이름
    const m = document.cookie.split("; ").find(c => c.startsWith("XSRF-TOKEN="));
    return m ? decodeURIComponent(m.split("=")[1]) : "";
}

export default function AdminLogin() {
    const [id, setId] = useState("");
    const [pw, setPw] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const from = (location.state as { from?: Location })?.from?.pathname || "/admin/home";

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!id || !pw) {
            alert("아이디/비밀번호를 입력하세요.");
            return;
        }

        try {
            const xsrf = getXsrfToken();

            const res = await apiFetch("/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
                    "X-XSRF-TOKEN": xsrf,
                },
                body: new URLSearchParams({
                    id: id,
                    password: pw,
                }).toString(),
            });

            console.log([...res.headers.entries()]);

            const accessToken = res.headers.get("Authorization")?.replace("Bearer ", "");
            const refreshToken = res.headers.get("X-Refresh-Token");

            if (!accessToken) {
                throw new Error("토큰이 없습니다.");
            }

            console.log(accessToken)
            console.log(refreshToken)

            auth.save(accessToken, refreshToken);

            navigate(from, { replace: true });
        } catch (err) {
            console.error(err);
            alert("로그인에 실패했습니다.");
        }
    };

    return (
        <div className="flex min-h-[70vh] items-center justify-center">
            <div className="w-full max-w-sm">
                <Card>
                    <CardHeader title="로그인" />
                    <CardBody>
                        <form onSubmit={onSubmit} className="space-y-4">
                            <Input placeholder="아이디" value={id} onChange={(e) => setId(e.target.value)} />
                            <Input placeholder="비밀번호" type="password" value={pw} onChange={(e) => setPw(e.target.value)} />
                            <Button type="submit" className="w-full">로그인</Button>
                        </form>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
}
