export type Role = 'user' | 'assistant';

export interface ChatPayload {
  protocolVersion: '1.0';
  response: {
    text: string;
    components?: UIComponent[];
  };
}

interface BaseComponent {
  id: string;
  title?: string;
  description?: string;
}

export interface CardComponent extends BaseComponent {
  type: 'card';
  data: {
    fields: Array<{ label: string; value: string | number }>;
  };
}

export interface TableComponent extends BaseComponent {
  type: 'table';
  data: {
    columns: Array<{ name: string; label: string; align?: 'left' | 'right' | 'center' }>;
    rows: Array<Record<string, string | number>>;
  };
}

export interface ChartComponent extends BaseComponent {
  type: 'chart';
  data: {
    chartType: 'bar' | 'line' | 'pie';
    labels: string[];
    series: Array<{ name: string; values: number[] }>;
  };
}

export interface FormComponent extends BaseComponent {
  type: 'form';
  data: {
    submitLabel?: string;
    fields: Array<{
      name: string;
      label: string;
      fieldType: 'text' | 'textarea' | 'number' | 'select';
      required?: boolean;
      options?: string[];
      placeholder?: string;
    }>;
  };
}

export type UIComponent = CardComponent | TableComponent | ChartComponent | FormComponent;

export interface ChatMessage {
  id: string;
  role: Role;
  text: string;
  payload?: ChatPayload;
}

export const isChatPayload = (value: unknown): value is ChatPayload => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const maybePayload = value as Partial<ChatPayload>;
  return maybePayload.protocolVersion === '1.0' && typeof maybePayload.response?.text === 'string';
};
