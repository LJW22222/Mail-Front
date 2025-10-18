export type FieldType =
    | 'title'         // 제목(고정 텍스트)
    | 'description'   // 설명(고정 텍스트)
    | 'divider'       // 구분선
    | 'text'          // 단답
    | 'textarea'      // 장문
    | 'number'        // 숫자
    | 'date'          // 날짜
    | 'email'         // 이메일
    | 'radio'         // 단일선택
    | 'checkbox'      // 다중선택
    | 'select'        // 드롭다운
    | 'rating';       // 별점(1~N)

export interface BaseField {
    id: string;
    type: FieldType;
    label: string;
    required?: boolean;
    lockOnPublish?: boolean; // 발행 후 잠금
    level?: number;
}

export interface TitleField extends BaseField {
    type: 'title';
}
export interface DescriptionField extends BaseField {
    type: 'description';
}
export interface DividerField extends BaseField {
    type: 'divider';
}

export interface TextField extends BaseField {
    type: 'text' | 'email';
    placeholder?: string;
}
export interface TextAreaField extends BaseField {
    type: 'textarea';
    placeholder?: string;
    rows?: number;
}
export interface NumberField extends BaseField {
    type: 'number';
    min?: number;
    max?: number;
    step?: number;
}
export interface DateField extends BaseField {
    type: 'date';
    minDate?: string; // YYYY-MM-DD
    maxDate?: string;
}
export interface RadioField extends BaseField {
    type: 'radio';
    options: string[];
}
export interface CheckboxField extends BaseField {
    type: 'checkbox';
    options: string[];
}
export interface SelectField extends BaseField {
    type: 'select';
    options: string[];
}
export interface RatingField extends BaseField {
    type: 'rating';
    max?: number; // 별점 최대값 (기본 5)
}

export type Field =
    | TitleField
    | DescriptionField
    | DividerField
    | TextField
    | TextAreaField
    | NumberField
    | DateField
    | RadioField
    | CheckboxField
    | SelectField
    | RatingField;

export interface SurveySchema {
    id: string;
    title: string;       // 설문 메타 제목(리스트용)
    description?: string;
    fields: Field[];     // 렌더 순서
    status: 'draft' | 'published';
    version: number;
}

// 타입가드 (편집/렌더 시 안전하게 좁히기)
export const isTextLike = (f: Field): f is TextField | TextAreaField =>
    f.type === 'text' || f.type === 'textarea' || f.type === 'email';

export const isOptionLike = (f: Field): f is RadioField | CheckboxField | SelectField =>
    f.type === 'radio' || f.type === 'checkbox' || f.type === 'select';


export type SurveyListItem = {
    id: number;
    title: string;
    description?: string;
    status: "DRAFT" | "PUBLISHED" | string;
    version?: number;
    createdAt?: string; // 백엔드에서 주면 사용, 없으면 화면에서 대체 표시
};