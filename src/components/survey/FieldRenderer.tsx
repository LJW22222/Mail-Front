import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import type { Field } from '../../types/survey';

export function FieldRenderer({ field, disabled = false }: { field: Field; disabled?: boolean }) {
    switch (field.type) {
        case 'title':
            return <h2 className="text-xl font-semibold">{field.label}</h2>;

        case 'description':
            return <p className="text-gray-600">{field.label}</p>;

        case 'divider':
            return <hr className="my-4" />;

        case 'text':
        case 'email':
            return (
                <div>
                    <label className="mb-1 block text-sm text-gray-600">
                        {field.label}{field.required ? ' *' : ''}
                    </label>
                    <Input
                        type={field.type === 'email' ? 'email' : 'text'}
                        placeholder={field.placeholder}
                        disabled={disabled}
                    />
                </div>
            );

        case 'textarea':
            return (
                <div>
                    <label className="mb-1 block text-sm text-gray-600">
                        {field.label}{field.required ? ' *' : ''}
                    </label>
                    <Textarea
                        className="resize-y"
                        rows={field.rows ?? 4}
                        placeholder={field.placeholder}
                        disabled={disabled}
                    />
                </div>
            );

        case 'number':
            return (
                <div>
                    <label className="mb-1 block text-sm text-gray-600">
                        {field.label}{field.required ? ' *' : ''}
                    </label>
                    <Input
                        type="number"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        disabled={disabled}
                    />
                </div>
            );

        case 'date':
            return (
                <div>
                    <label className="mb-1 block text-sm text-gray-600">
                        {field.label}{field.required ? ' *' : ''}
                    </label>
                    <Input
                        type="date"
                        min={field.minDate}
                        max={field.maxDate}
                        disabled={disabled}
                    />
                </div>
            );

        case 'radio':
            return (
                <div>
                    <p className="mb-1 text-sm text-gray-600">
                        {field.label}{field.required ? ' *' : ''}
                    </p>
                    <div className="space-y-1">
                        {field.options.map((opt, i) => (
                            <label key={i} className="flex items-center gap-2">
                                <input type="radio" name={field.id} disabled={disabled} />
                                <span>{opt}</span>
                            </label>
                        ))}
                    </div>
                </div>
            );

        case 'checkbox':
            return (
                <div>
                    <p className="mb-1 text-sm text-gray-600">
                        {field.label}{field.required ? ' *' : ''}
                    </p>
                    <div className="space-y-1">
                        {field.options.map((opt, i) => (
                            <label key={i} className="flex items-center gap-2">
                                <input type="checkbox" name={`${field.id}-${i}`} disabled={disabled} />
                                <span>{opt}</span>
                            </label>
                        ))}
                    </div>
                </div>
            );

        case 'select':
            return (
                <div>
                    <label className="mb-1 block text-sm text-gray-600">
                        {field.label}{field.required ? ' *' : ''}
                    </label>
                    <select className="w-full rounded-lg border border-gray-300 px-3 py-2" disabled={disabled}>
                        <option value="">선택하세요</option>
                        {field.options.map((opt, i) => (
                            <option key={i} value={opt}>{opt}</option>
                        ))}
                    </select>
                </div>
            );

        case 'rating':
            return (
                <div>
                    <p className="mb-1 text-sm text-gray-600">
                        {field.label}{field.required ? ' *' : ''}
                    </p>
                    <div className="flex gap-1">
                        {Array.from({ length: field.max ?? 5 }).map((_, i) => (
                            <button key={i} className="h-8 w-8 rounded-full border border-gray-300">★</button>
                        ))}
                    </div>
                </div>
            );

        default:
            return null;
    }
}
