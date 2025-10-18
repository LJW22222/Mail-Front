// src/api/surveys.ts
import { apiFetch } from "../libs/api";
import type {SurveyListItem, SurveySchema} from "../types/survey.ts";

export async function createSurvey(schema: any) {
    console.log("schema json: :: " + JSON.stringify(schema, null, 2));

    const res = await apiFetch("/admin/surveys", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(schema),
    });

    // 디버깅 도움: HTML 날아오는지 확인
    const ct = res.headers.get("content-type") || "";
    const text = await res.text();

    if (!res.ok) throw new Error(text || "설문 저장 실패");
    if (!ct.includes("application/json")) throw new Error("서버가 JSON이 아닌 응답을 반환했습니다.");

    return JSON.parse(text) as { id: string; version: number };
}

export async function getSurveyList(): Promise<SurveyListItem[]> {
    const res = await apiFetch("/surveys", { method: "GET" });
    if (!res.ok) throw new Error((await res.text()) || "목록 조회 실패");
    return res.json();
}

// 단건 조회 (관리자용이면 /admin/surveys/:id, 공개용이면 /surveys/:id로 맞춰)
export async function getSurveyDetail(id: string | number): Promise<SurveySchema> {
    const res = await apiFetch(`/surveys/${id}`, { method: "GET" });

    if (!res.ok) throw new Error((await res.text()) || "상세 조회 실패");
    return res.json();
}

// 응답 제출 (공개 엔드포인트 권장: /surveys/:id/responses)
export async function submitSurveyResponse(
    id: string | number,
    payload: { answers: Array<{ fieldId: string; value: string | number | string[] }> }
) {
    const res = await apiFetch(`/survey/submit/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error((await res.text()) || "제출 실패");
    return res.json();
}

export async function deleteSurvey(
    id: string | number
) {

    const res = await apiFetch(`/admin/surveys/${id}`, {
        method : "DELETE",
        headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) throw new Error((await res.text()) || "삭제 실패");
    return res.json();
}