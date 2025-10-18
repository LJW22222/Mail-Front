// src/pages/SurveyDetail.tsx
import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Card, { CardBody } from "../components/ui/Card";
import Button from "../components/ui/Button";
import { getSurveyDetail, submitSurveyResponse } from "../api/surveys";
import type { SurveySchema, Field } from "../types/survey";
import AnswerField from "../components/survey/AnswerField";

export default function SurveyDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [survey, setSurvey] = useState<SurveySchema | null>(null);
    const [answers, setAnswers] = useState<Record<string, any>>({});
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // 불러오기
    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                setLoading(true);
                if (!id) throw new Error("잘못된 경로");
                const data = await getSurveyDetail(id);
                if (!mounted) return;
                setSurvey(data);

                // 초기 답변 state 준비(빈 값)
                const init: Record<string, any> = {};
                for (const f of data.fields) {
                    if (f.type === "checkbox") init[f.id] = [];      // 다중선택은 배열
                    else init[f.id] = "";                             // 그 외 공백/0
                }
                setAnswers(init);
            } catch (e: any) {
                setError(e?.message || "상세 조회 실패");
            } finally {
                if (mounted) setLoading(false);
            }
        })();
        return () => { mounted = false; };
    }, [id]);

    // 필수값 검증
    const validate = () => {
        if (!survey) return false;
        for (const f of survey.fields) {
            if (!f.required) continue;
            const v = answers[f.id];
            if (f.type === "checkbox") {
                if (!Array.isArray(v) || v.length === 0) return false;
            } else if (v === null || v === undefined || v === "") {
                return false;
            }
        }
        return true;
    };

    const canSubmit = useMemo(() => validate(), [answers, survey]);

    const onChange = (field: Field, next: any) => {
        setAnswers(prev => ({ ...prev, [field.id]: next }));
    };

    const onSubmit = async () => {
        if (!survey || !id) return;
        if (!canSubmit) {
            alert("필수 항목을 모두 입력해주세요.");
            return;
        }
        try {
            setSubmitting(true);
            const payload = {
                answers: Object.entries(answers).map(([fieldId, value]) => ({ fieldId, value })),
            };
            await submitSurveyResponse(id, payload);
            alert("제출되었습니다. 감사합니다!");
            navigate("/"); // 또는 목록으로
        } catch (e: any) {
            alert(e?.message || "제출 실패");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <Card><CardBody>불러오는 중...</CardBody></Card>;
    if (error || !survey) return <Card><CardBody className="text-red-600">{error || "오류"}</CardBody></Card>;

    return (
        <div className="mx-auto max-w-2xl space-y-5">
            <div>
                <h1 className="text-3xl font-bold">{survey.title}</h1>
                {survey.description && <p className="mt-1 text-gray-600 whitespace-pre-wrap">{survey.description}</p>}
            </div>

            <Card>
                <CardBody>
                    <form className="space-y-5" onSubmit={e => { e.preventDefault(); onSubmit(); }}>
                        {survey.fields
                            .slice() // level 순 정렬이 이미 되어 있으면 불필요, 혹시 모르니 방어
                            .sort((a, b) => (a.level ?? 0) - (b.level ?? 0))
                            .map(f => (
                                <div key={f.id} className="rounded-lg border border-gray-200 p-4">
                                    <AnswerField field={f} value={answers[f.id]} onChange={v => onChange(f, v)} />
                                </div>
                            ))}

                        <div className="pt-2">
                            <Button type="submit" disabled={submitting || !canSubmit}>
                                {submitting ? "제출 중..." : "제출하기"}
                            </Button>
                        </div>
                    </form>
                </CardBody>
            </Card>
        </div>
    );
}
