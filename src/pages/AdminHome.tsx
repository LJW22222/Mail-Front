// src/pages/AdminHome.tsx
import { Link } from "react-router-dom";
import { auth } from "../auth/auth";
import Button from "../components/ui/Button";
import Card, { CardBody } from "../components/ui/Card";
import SurveyList from "../components/survey/SurveyList";

export default function AdminHome() {
    return (
        <div className="mx-auto max-w-3xl">
            <h1 className="mb-2 text-3xl font-bold">관리자 페이지</h1>
            <p className="mb-6 text-gray-600">아래에서 작업을 선택하세요.</p>

            <div className="mb-8 flex flex-wrap gap-3">
                <Link to="/surveys/new"><Button>설문조사 만들기</Button></Link>
                <Link to="/surveys"><Button variant="secondary">설문조사 목록</Button></Link>
                <Button variant="ghost" onClick={() => { auth.logout(); location.href = "/"; }}>
                    로그아웃
                </Button>
            </div>

            {/* 최근 N개만 간단 프리뷰 */}
            <SurveyList title="설문지" limit={10} emptyText="최근 생성된 설문이 없습니다." />

            <Card className="mt-6">
                <CardBody>
                    <p>관리자 전용 페이지 입니다.</p>
                </CardBody>
            </Card>
        </div>
    );
}
