// src/components/surveys/AnswerField.tsx
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import type { Field } from "../../types/survey";

type Props = {
    field: Field;
    value: any;
    onChange: (next: any) => void;
};

export default function AnswerField({ field, value, onChange }: Props) {
    const common = (
        <label className="block text-sm font-medium text-gray-700 mb-1">
            {field.label}{field.required ? " *" : ""}
        </label>
    );

    switch (field.type) {
        case "title":
            return <h2 className="text-xl font-bold">{field.label}</h2>;
        case "description":
            return <p className="text-gray-600">{field.label}</p>;
        case "divider":
            return <hr className="my-4" />;

        case "text":
        case "email":
            return (
                <div>
                    {common}
                    <Input
                        type={field.type === "email" ? "email" : "text"}
                        placeholder={field.placeholder ?? ""}
                        value={value ?? ""}
                        onChange={e => onChange(e.target.value)}
                    />
                </div>
            );

        case "textarea":
            return (
                <div>
                    {common}
                    <Textarea
                        placeholder={field.placeholder ?? ""}
                        rows={field.rows ?? 4}
                        value={value ?? ""}
                        onChange={e => onChange(e.target.value)}
                    />
                </div>
            );

        case "number":
            return (
                <div>
                    {common}
                    <Input
                        type="number"
                        min={field.min}
                        max={field.max}
                        step={field.step ?? 1}
                        value={value ?? ""}
                        onChange={e => onChange(e.target.value === "" ? "" : Number(e.target.value))}
                    />
                    <div className="mt-1 text-xs text-gray-500">
                        {field.min != null && `최소 ${field.min} `}
                        {field.max != null && `최대 ${field.max} `}
                        {field.step != null && `간격 ${field.step}`}
                    </div>
                </div>
            );

        case "date":
            return (
                <div>
                    {common}
                    <Input
                        type="date"
                        min={field.minDate ?? undefined}
                        max={field.maxDate ?? undefined}
                        value={value ?? ""}
                        onChange={e => onChange(e.target.value)}
                    />
                </div>
            );

        case "radio":
            return (
                <div>
                    {common}
                    <div className="space-y-2">
                        {(field.options ?? []).map((opt, idx) => (
                            <label key={`${field.id}-radio-${idx}`} className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name={field.id}
                                    checked={value === opt}
                                    onChange={() => onChange(opt)}
                                />
                                <span>{opt}</span>
                            </label>
                        ))}
                    </div>
                </div>
            );

        case "checkbox":
            return (
                <div>
                    {common}
                    <div className="space-y-2">
                        {(field.options ?? []).map((opt, idx) => {
                            const arr: string[] = Array.isArray(value) ? value : [];
                            const checked = arr.includes(opt);
                            return (
                                <label key={`${field.id}-chk-${idx}`} className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={e => {
                                            if (e.target.checked) onChange([...arr, opt]);
                                            else onChange(arr.filter(v => v !== opt));
                                        }}
                                    />
                                    <span>{opt}</span>
                                </label>
                            );
                        })}
                    </div>
                </div>
            );

        case "select":
            return (
                <div>
                    {common}
                    <select
                        className="w-full rounded-lg border border-gray-300 px-3 py-2"
                        value={value ?? ""}
                        onChange={e => onChange(e.target.value)}
                    >
                        <option value="" disabled>선택하세요</option>
                        {(field.options ?? []).map((opt, idx) => (
                            <option key={`${field.id}-opt-${idx}`} value={opt}>{opt}</option>
                        ))}
                    </select>
                </div>
            );

        case "rating": {
            const max = field.max ?? 5;
            const cur = Number(value ?? 0);
            return (
                <div>
                    {common}
                    <div className="flex items-center gap-2">
                        {Array.from({ length: max }).map((_, i) => {
                            const n = i + 1;
                            return (
                                <button
                                    key={n}
                                    type="button"
                                    onClick={() => onChange(n)}
                                    className={n <= cur ? "text-yellow-500" : "text-gray-300"}
                                    aria-label={`${n}점`}
                                >
                                    ★
                                </button>
                            );
                        })}
                        <span className="text-sm text-gray-600">{cur || 0}/{max}</span>
                    </div>
                </div>
            );
        }

        default:
            return null;
    }
}
