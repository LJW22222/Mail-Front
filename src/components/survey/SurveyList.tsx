// src/components/surveys/SurveyList.tsx
import { useEffect, useMemo, useState } from "react";
import Card, { CardHeader, CardBody } from "../ui/Card";
import { getSurveyList, deleteSurvey } from "../../api/surveys";
import type { SurveyListItem } from "../../types/survey";
import { Link } from "react-router-dom";
import Button from "../ui/Button";
import { auth } from "../../auth/auth";

type Props = {
    title?: string;
    limit?: number;
    emptyText?: string;
    loader?: () => Promise<SurveyListItem[]>;
};

export default function SurveyList({
                                       title = "설문조사 목록",
                                       limit,
                                       emptyText = "아직 생성된 설문이 없습니다.",
                                       loader = getSurveyList,
                                   }: Props) {
    const [items, setItems] = useState<SurveyListItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | number | null>(null);
    const isAdmin = auth.hasRole("ROLE_ADMIN");

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                setLoading(true);
                const data = await loader();
                if (!mounted) return;

                const sorted = [...data].sort((a, b) => {
                    const da = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                    const db = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                    return db - da;
                });

                setItems(limit ? sorted.slice(0, limit) : sorted);
            } catch (e: any) {
                setError(e?.message || "목록 조회 실패");
            } finally {
                if (mounted) setLoading(false);
            }
        })();
        return () => { mounted = false; };
    }, [limit, loader]);

    const gridItems = useMemo(() => items, [items]);

    const handleDelete = async (e: React.MouseEvent, id: string | number) => {
        // 카드(Link) 클릭으로 상세 이동되는 걸 막는다.
        e.preventDefault();
        e.stopPropagation();
        if (!window.confirm("정말 삭제하시겠습니까?")) return;

        try {
            setDeletingId(id);
            await deleteSurvey(id);
            console.log(id)
            setItems(prev => prev.filter(s => s.id !== id)); // 낙관적 업데이트
            alert("삭제되었습니다.");
        } catch (err: any) {
            alert(err?.message || "삭제 중 오류가 발생했습니다.");
        } finally {
            setDeletingId(null);
        }
    };

    const isPublished = (status?: string) => (status ?? "").toLowerCase() === "published";

    return (
        <div className="space-y-4">
            {!!title && <h1 className="text-2xl font-bold">{title}</h1>}

            {loading && <Card><CardBody>불러오는 중...</CardBody></Card>}

            {error && !loading && (
                <Card><CardBody className="text-red-600">{error}</CardBody></Card>
            )}

            {!loading && !error && gridItems.length === 0 && (
                <Card><CardBody>{emptyText}</CardBody></Card>
            )}

            {!loading && !error && gridItems.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {gridItems.map((s) => (
                        <Link
                            key={s.id}
                            to={`/surveys/${s.id}`}
                            className="block transition hover:scale-[1.01]"
                        >
                            <Card className="relative cursor-pointer hover:border-blue-400">
                                {/* 우상단 관리자 액션: 삭제 버튼 */}
                                {isAdmin && (
                                    <div className="absolute right-3 top-3">
                                        <Button
                                            variant="ghost"
                                            onClick={(e) => handleDelete(e, s.id)}
                                            disabled={deletingId === s.id}
                                        >
                                            {deletingId === s.id ? "삭제 중..." : "삭제"}
                                        </Button>
                                    </div>
                                )}

                                <CardHeader title={s.title} />
                                <CardBody>
                                    <div className="text-sm text-gray-500">
                                        생성일: {s.createdAt ? new Date(s.createdAt).toLocaleDateString() : "-"}
                                    </div>
                                    <div className="text-sm">
                                        상태:{" "}
                                        <span className={isPublished(s.status) ? "text-emerald-600" : "text-gray-600"}>
                      {isPublished(s.status) ? "진행중" : "초안"}
                    </span>
                                    </div>
                                    {s.description && (
                                        <div className="mt-2 line-clamp-2 text-sm text-gray-500">
                                            {s.description}
                                        </div>
                                    )}
                                </CardBody>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
