import SurveyList from "../components/survey/SurveyList";
import { getSurveyList } from "../api/surveys";

export default function Survey() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-6">
            <h1 className="mb-4 text-3xl font-bold text-gray-800">설문조사 목록 페이지</h1>
            <SurveyList limit={10} loader={getSurveyList} emptyText="진행 중인 설문이 없습니다." />
        </div>
    );
}
