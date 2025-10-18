import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Card, { CardBody, CardHeader } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import { FieldRenderer } from "../components/survey/FieldRenderer";
import { createSurvey } from "../api/surveys";
import type {
    Field, SurveySchema, FieldType, TextField, TextAreaField,
    RadioField, CheckboxField, SelectField, NumberField, DateField, RatingField,
} from "../types/survey";
import { isOptionLike, isTextLike } from "../types/survey";

const nid = () => Math.random().toString(36).slice(2, 9);

const defaultSchema: SurveySchema = {
    id: nid(),
    title: "새 설문",
    description: "",
    fields: [
        { id: nid(), type: "title", label: "설문 제목", lockOnPublish: true },
        { id: nid(), type: "description", label: "간단한 안내 문구입니다." },
        { id: nid(), type: "divider", label: "구분선" },
    ],
    status: "draft",
    version: 1,
};

export default function SurveyBuilder() {
    const [schema, setSchema] = useState<SurveySchema>(defaultSchema);
    const [previewOpen, setPreviewOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const isPublished = schema.status === "published";

    // 미리보기 열기
    const openPreview = () => setPreviewOpen(true);
    const closePreview = () => setPreviewOpen(false);

    // 발행(미리보기에서 최종 확정)
    const publish = async () => {
        if (submitting) return;
        setSubmitting(true);
        try {
            const next: SurveySchema = {
                ...schema,
                fields: schema.fields.map((f, i) => ({ ...f, level: i })),   // ✅ 순서 부여
                status: "published",
                version: schema.version + 1,
            };
            const { id, version } = await createSurvey(next); // 서버 저장
            alert("발행 완료!");
            // 필요하면 최신 id/version으로 동기화
            setSchema({ ...next, id, version });
            navigate("/admin/home", { replace: true });
        } catch (e) {
            console.error(e);
            alert("발행 중 오류가 발생했습니다.");
        } finally {
            setSubmitting(false);
            closePreview();
        }
    };

    // 필드 추가/삭제/이동/수정 로직은 동일
    const addField = (type: FieldType) => {
        let field: Field;
        switch (type) {
            case "title":
                field = { id: nid(), type, label: "설문 제목", lockOnPublish: true };
                break;
            case "description":
                field = { id: nid(), type, label: "설명 텍스트" };
                break;
            case "divider":
                field = { id: nid(), type, label: "구분선" };
                break;
            case "text":
                field = { id: nid(), type, label: "단답", placeholder: "" } as TextField;
                break;
            case "email":
                field = { id: nid(), type, label: "이메일", placeholder: "" } as TextField;
                break;
            case "textarea":
                field = { id: nid(), type, label: "장문", placeholder: "", rows: 4 } as TextAreaField;
                break;
            case "number":
                field = { id: nid(), type, label: "숫자", min: 0, max: 100, step: 1 } as NumberField;
                break;
            case "date":
                field = { id: nid(), type, label: "날짜" } as DateField;
                break;
            case "radio":
                field = { id: nid(), type, label: "단일 선택", options: ["옵션 1", "옵션 2"] } as RadioField;
                break;
            case "checkbox":
                field = { id: nid(), type, label: "다중 선택", options: ["옵션 1", "옵션 2"] } as CheckboxField;
                break;
            case "select":
                field = { id: nid(), type, label: "드롭다운", options: ["옵션 1", "옵션 2"] } as SelectField;
                break;
            case "rating":
                field = { id: nid(), type, label: "만족도", max: 5 } as RatingField;
                break;
            default:
                return;
        }
        setSchema(prev => ({ ...prev, fields: [...prev.fields, field] }));
    };

    const removeField = (id: string) => {
        setSchema(prev => ({ ...prev, fields: prev.fields.filter(f => f.id !== id) }));
    };

    const move = (i: number, dir: -1 | 1) => {
        setSchema(prev => {
            const arr = [...prev.fields];
            const j = i + dir;
            if (j < 0 || j >= arr.length) return prev;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            return { ...prev, fields: arr };
        });
    };

    const updateField = <T extends Field>(id: string, patch: Partial<T>) => {
        setSchema(prev => {
            const arr = prev.fields.map(f => (f.id === id ? ({ ...f, ...patch } as Field) : f));
            return { ...prev, fields: arr };
        });
    };

    const toolbox = useMemo(
        () =>
            [
                { type: "title", label: "제목" },
                { type: "description", label: "설명" },
                { type: "divider", label: "구분선" },
                { type: "text", label: "단답" },
                { type: "textarea", label: "장문" },
                { type: "email", label: "이메일" },
                { type: "number", label: "숫자" },
                { type: "date", label: "날짜" },
                { type: "radio", label: "단일 선택" },
                { type: "checkbox", label: "다중 선택" },
                { type: "select", label: "드롭다운" },
                { type: "rating", label: "별점" },
            ] as const,
        []
    );

    return (
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
            {/* TOOLBOX */}
            <Card>
                <CardHeader title="필드 추가" />
                <CardBody>
                    <div className="grid grid-cols-2 gap-2">
                        {toolbox.map(t => (
                            <Button key={t.type} variant="ghost" onClick={() => addField(t.type)}>
                                {t.label}
                            </Button>
                        ))}
                    </div>
                    <hr className="my-4" />
                    <div className="space-y-2">
                        <label className="block text-sm text-gray-600">설문 메타 제목</label>
                        <Input
                            value={schema.title}
                            onChange={e => setSchema(s => ({ ...s, title: e.target.value }))}
                            disabled={isPublished}
                        />
                        <label className="block text-sm text-gray-600">설명</label>
                        <Textarea
                            value={schema.description}
                            onChange={e => setSchema(s => ({ ...s, description: e.target.value }))}
                            disabled={isPublished}
                        />
                    </div>
                    <div className="mt-4 flex gap-2">
                        {/* 임시 저장 제거 */}
                        <Button variant="secondary" onClick={openPreview}>
                            미리보기
                        </Button>
                    </div>
                </CardBody>
            </Card>

            {/* CANVAS */}
            <Card>
                <CardHeader title={`폼 구성 (${schema.status})`} />
                <CardBody>
                    <div className="space-y-4">
                        {schema.fields.map((f, i) => {
                            const locked = isPublished && f.lockOnPublish;
                            return (
                                <div key={f.id} className="rounded-xl border border-gray-200 p-4">
                                    <FieldRenderer field={f} />
                                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                                        {f.type !== "divider" && (
                                            <>
                                                <div>
                                                    <label className="block text-sm text-gray-600">라벨</label>
                                                    <Input
                                                        value={f.label}
                                                        onChange={e => updateField(f.id, { label: e.target.value })}
                                                        disabled={locked}
                                                    />
                                                </div>

                                                {f.type !== "title" && (
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            id={`req-${f.id}`} type="checkbox"
                                                            checked={!!f.required}
                                                            onChange={e => updateField(f.id, { required: e.target.checked })}
                                                            disabled={locked}
                                                        />
                                                        <label htmlFor={`req-${f.id}`} className="text-sm">필수</label>
                                                    </div>
                                                )}
                                            </>
                                        )}

                                        {isTextLike(f) && (
                                            <>
                                                <div className="sm:col-span-2">
                                                    <label className="block text-sm text-gray-600">플레이스홀더</label>
                                                    <Input
                                                        value={f.placeholder ?? ""}
                                                        onChange={e => updateField<typeof f>(f.id, { placeholder: e.target.value })}
                                                        disabled={locked}
                                                    />
                                                </div>
                                                {f.type === "textarea" && (
                                                    <div>
                                                        <label className="block text-sm text-gray-600">행</label>
                                                        <Input
                                                            type="number"
                                                            value={f.rows ?? 4}
                                                            onChange={e => updateField<typeof f>(f.id, { rows: Number(e.target.value || 0) })}
                                                            disabled={locked}
                                                        />
                                                    </div>
                                                )}
                                            </>
                                        )}

                                        {f.type === "number" && (
                                            <>
                                                <div>
                                                    <label className="block text-sm text-gray-600">최소값</label>
                                                    <Input
                                                        type="number"
                                                        value={(f as NumberField).min ?? ""}
                                                        onChange={e => updateField<typeof f>(f.id, { min: Number(e.target.value) })}
                                                        disabled={locked}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm text-gray-600">최대값</label>
                                                    <Input
                                                        type="number"
                                                        value={(f as NumberField).max ?? ""}
                                                        onChange={e => updateField<typeof f>(f.id, { max: Number(e.target.value) })}
                                                        disabled={locked}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm text-gray-600">간격(step)</label>
                                                    <Input
                                                        type="number"
                                                        value={(f as NumberField).step ?? 1}
                                                        onChange={e => updateField<typeof f>(f.id, { step: Number(e.target.value) })}
                                                        disabled={locked}
                                                    />
                                                </div>
                                            </>
                                        )}

                                        {f.type === "date" && (
                                            <>
                                                <div>
                                                    <label className="block text-sm text-gray-600">최소 날짜</label>
                                                    <Input
                                                        type="date"
                                                        value={(f as DateField).minDate ?? ""}
                                                        onChange={e => updateField<typeof f>(f.id, { minDate: e.target.value })}
                                                        disabled={locked}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm text-gray-600">최대 날짜</label>
                                                    <Input
                                                        type="date"
                                                        value={(f as DateField).maxDate ?? ""}
                                                        onChange={e => updateField<typeof f>(f.id, { maxDate: e.target.value })}
                                                        disabled={locked}
                                                    />
                                                </div>
                                            </>
                                        )}

                                        {isOptionLike(f) && (
                                            <div className="sm:col-span-2">
                                                <label className="block text-sm text-gray-600">옵션(줄바꿈으로 구분)</label>
                                                <Textarea
                                                    className="h-28"
                                                    value={f.options.join("\n")}
                                                    onChange={(e) =>
                                                        updateField<typeof f>(f.id, {
                                                            options: e.target.value.split("\n").map((s) => s),
                                                        })
                                                    }
                                                    onKeyDown={(e) => {
                                                        if (e.key === "Enter" && (e.nativeEvent as any).isComposing) {
                                                            e.preventDefault();
                                                            const el = e.currentTarget;
                                                            const { selectionStart, selectionEnd, value } = el;
                                                            const next = value.slice(0, selectionStart) + "\n" + value.slice(selectionEnd);

                                                            updateField<typeof f>(f.id, { options: next.split("\n").map((s) => s) });

                                                            requestAnimationFrame(() => {
                                                                el.selectionStart = el.selectionEnd = selectionStart + 1;
                                                            });
                                                        }
                                                    }}
                                                    disabled={locked}
                                                />
                                            </div>
                                        )}


                                        {f.type === "rating" && (
                                            <div>
                                                <label className="block text-sm text-gray-600">최대 별점</label>
                                                <Input
                                                    type="number"
                                                    value={(f as RatingField).max ?? 5}
                                                    onChange={e => updateField<typeof f>(f.id, { max: Number(e.target.value || 5) })}
                                                    disabled={locked}
                                                />
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-3 flex gap-2">
                                        <Button variant="ghost" onClick={() => move(i, -1)}>위로</Button>
                                        <Button variant="ghost" onClick={() => move(i, 1)}>아래로</Button>
                                        <Button variant="ghost" onClick={() => removeField(f.id)} disabled={locked}>삭제</Button>
                                        {f.lockOnPublish && <span className="ml-auto text-xs text-amber-600">발행 후 잠금</span>}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardBody>
            </Card>

            {/* PREVIEW MODAL */}
            {previewOpen && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-black/50">
                    <div className="w-full max-w-2xl rounded-xl bg-white p-5 shadow-xl">
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="text-lg font-semibold">미리보기</h3>
                            <button className="text-gray-500 hover:text-gray-700" onClick={closePreview}>✕</button>
                        </div>

                        <div className="space-y-4 max-h-[60vh] overflow-auto pr-1">
                            {/* 설문 제목/설명 */}
                            <div>
                                <h2 className="text-2xl font-bold">{schema.title || "제목 없음"}</h2>
                                {schema.description && <p className="text-gray-600 mt-1">{schema.description}</p>}
                            </div>
                            {/* 실제 렌더 뷰와 동일한 FieldRenderer 사용 */}
                            {schema.fields.map(f => (
                                <div key={`pv-${f.id}`} className="rounded-lg border border-gray-200 p-4">
                                    <FieldRenderer field={f} />
                                </div>
                            ))}
                        </div>

                        <div className="mt-5 flex justify-end gap-2">
                            <Button variant="ghost" onClick={closePreview}>수정하기</Button>
                            <Button variant="secondary" disabled={submitting} onClick={publish}>
                                {submitting ? "발행 중..." : "발행"}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
