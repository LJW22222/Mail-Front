// src/pages/Contact.tsx
import { useState } from "react";
import {apiFetch} from "../libs/api.ts";

type FormState = {
    name: string;
    email: string;
    subject: string;
    message: string;
    // 스팸 봇 방지(보이면 안 됨)
    website?: string;
};

export default function Contact() {
    const [form, setForm] = useState<FormState>({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "", // honeypot
    });
    const [submitting, setSubmitting] = useState(false);
    const [ok, setOk] = useState<string | null>(null);
    const [err, setErr] = useState<string | null>(null);

    const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        if (!form.name.trim()) return "이름을 입력해주세요.";
        if (!/^\S+@\S+\.\S+$/.test(form.email)) return "올바른 이메일을 입력해주세요.";
        if (!form.subject.trim()) return "제목을 입력해주세요.";
        if (!form.message.trim()) return "문의 내용을 입력해주세요.";
        if (form.website && form.website.trim().length > 0) return "스팸 감지됨."; // honeypot
        return null;
    };

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setOk(null);
        setErr(null);

        const v = validate();
        if (v) { setErr(v); return; }

        try {
            setSubmitting(true);
            const res = await apiFetch("/contact/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    subject: form.subject,
                    message: form.message,
                }),
            });

            if (!res.ok) throw new Error(await res.text());
            setOk("문의가 접수되었습니다. 빠르게 답변드릴게요!");
            setForm({ name: "", email: "", subject: "", message: "", website: "" });
        } catch (e: any) {
            setErr(e?.message || "전송 중 오류가 발생했습니다.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="mx-auto max-w-2xl px-4 py-10">
            <h1 className="text-3xl font-bold text-gray-900">문의하기</h1>
            <p className="mt-2 text-gray-600">서비스/제휴/버그 제보 등 무엇이든 남겨주세요.</p>

            <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
                {/* 이름 */}
                <div>
                    <label className="block text-sm text-gray-600 mb-1">이름</label>
                    <input
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-pink-300"
                        placeholder="홍길동"
                    />
                </div>

                {/* 이메일 */}
                <div>
                    <label className="block text-sm text-gray-600 mb-1">이메일</label>
                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={onChange}
                        className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-pink-300"
                        placeholder="you@example.com"
                    />
                </div>

                {/* 제목 */}
                <div>
                    <label className="block text-sm text-gray-600 mb-1">제목</label>
                    <input
                        name="subject"
                        value={form.subject}
                        onChange={onChange}
                        className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-pink-300"
                        placeholder="무엇을 도와드릴까요?"
                    />
                </div>

                {/* 내용 */}
                <div>
                    <label className="block text-sm text-gray-600 mb-1">내용</label>
                    <textarea
                        name="message"
                        value={form.message}
                        onChange={onChange}
                        rows={6}
                        className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-pink-300"
                        placeholder="자세히 적어주실수록 빠르게 도와드릴 수 있어요."
                    />
                </div>

                {/* honeypot (숨김) */}
                <div className="hidden">
                    <label>웹사이트</label>
                    <input name="website" value={form.website} onChange={onChange} />
                </div>

                {/* 상태 */}
                {ok && <div className="rounded-md bg-emerald-50 text-emerald-700 px-3 py-2">{ok}</div>}
                {err && <div className="rounded-md bg-rose-50 text-rose-700 px-3 py-2">{err}</div>}

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="rounded-lg bg-pink-600 px-5 py-2.5 text-white font-semibold hover:bg-pink-700 disabled:opacity-50"
                    >
                        {submitting ? "전송 중..." : "전송하기"}
                    </button>
                </div>

                {/* 대안: 메일로 바로 보내기 */}
                <p className="text-xs text-gray-500">
                    급하신가요? <a href="mailto:contact@goodbye-single.example" className="underline">contact@goodbye-single.example</a> 로 직접 메일을 보내주세요.
                </p>
            </form>
        </main>
    );
}
