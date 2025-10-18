import { useEffect, useState } from "react";
import Card, { CardBody, CardHeader } from "../components/ui/Card";
import Button from "../components/ui/Button";
import { FieldRenderer } from "../components/survey/FieldRenderer";
import type { SurveySchema } from "../types/survey";

export default function SurveyRunner() {
    const [schema, setSchema] = useState<SurveySchema | null>(null);

    useEffect(() => {
        const s = localStorage.getItem('survey:published');
        if (s) setSchema(JSON.parse(s));
    }, []);

    if (!schema) return <div>발행된 설문이 없습니다.</div>;

    return (
        <div className="mx-auto max-w-2xl">
            <Card>
                <CardHeader title={schema.title} />
                <CardBody>
                    {schema.description && <p className="mb-4 text-gray-600">{schema.description}</p>}
                    <div className="space-y-5">
                        {schema.fields.map((f) => (
                            <FieldRenderer key={f.id} field={f} />
                        ))}
                    </div>
                    <div className="mt-6">
                        <Button onClick={() => alert('응답 제출(데모)')}>제출</Button>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
