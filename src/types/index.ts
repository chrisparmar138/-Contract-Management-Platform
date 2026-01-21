// Field types supported in blueprints
export type FieldType = 'text' | 'date' | 'signature' | 'checkbox';

// Field metadata for blueprints
export interface BlueprintField {
  id: string;
  type: FieldType;
  label: string;
  position: { x: number; y: number };
  required?: boolean;
}

// Blueprint (reusable contract template)
export interface Blueprint {
  id: string;
  name: string;
  description?: string;
  fields: BlueprintField[];
  createdAt: string;
  updatedAt: string;
}

// Contract lifecycle states
export type ContractStatus = 'created' | 'approved' | 'sent' | 'signed' | 'locked' | 'revoked';

// Contract field with value
export interface ContractField extends BlueprintField {
  value: string | boolean | null;
}

// Contract instance
export interface Contract {
  id: string;
  name: string;
  blueprintId: string;
  blueprintName: string;
  status: ContractStatus;
  fields: ContractField[];
  createdAt: string;
  updatedAt: string;
}

// Dashboard filter options
export type StatusFilter = 'all' | 'active' | 'pending' | 'signed';

// Status display configuration
export const STATUS_CONFIG: Record<ContractStatus, { label: string; color: string; bgColor: string }> = {
  created: { label: 'Created', color: '#3b82f6', bgColor: '#dbeafe' },
  approved: { label: 'Approved', color: '#8b5cf6', bgColor: '#ede9fe' },
  sent: { label: 'Sent', color: '#f59e0b', bgColor: '#fef3c7' },
  signed: { label: 'Signed', color: '#10b981', bgColor: '#d1fae5' },
  locked: { label: 'Locked', color: '#6b7280', bgColor: '#f3f4f6' },
  revoked: { label: 'Revoked', color: '#ef4444', bgColor: '#fee2e2' },
};

// Field type display configuration
export const FIELD_TYPE_CONFIG: Record<FieldType, { label: string; icon: string }> = {
  text: { label: 'Text Field', icon: 'Type' },
  date: { label: 'Date Field', icon: 'Calendar' },
  signature: { label: 'Signature', icon: 'Pen' },
  checkbox: { label: 'Checkbox', icon: 'CheckSquare' },
};
