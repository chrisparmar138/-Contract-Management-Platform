'use client';

import React from 'react';
import { Contract, ContractField } from '@/types';
import { useContractStore } from '@/store/contractStore';
import { isEditable } from '@/lib/lifecycle';
import { Input, Checkbox } from '@/components/ui';
import { Type, Calendar, Pen, CheckSquare } from 'lucide-react';
import styles from './ContractForm.module.css';

interface ContractFormProps {
    contract: Contract;
    onFieldChange?: (fieldId: string, value: string | boolean | null) => void;
}

const iconMap = {
    text: Type,
    date: Calendar,
    signature: Pen,
    checkbox: CheckSquare,
};

export function ContractForm({ contract, onFieldChange }: ContractFormProps) {
    const { updateFieldValue } = useContractStore();
    const editable = isEditable(contract.status);

    const handleChange = (fieldId: string, value: string | boolean | null) => {
        updateFieldValue(contract.id, fieldId, value);
        if (onFieldChange) {
            onFieldChange(fieldId, value);
        }
    };

    return (
        <div className={styles.form}>
            <div className={styles.header}>
                <h3>Contract Fields</h3>
                {!editable && (
                    <span className={styles.readOnly}>Read Only</span>
                )}
            </div>

            <div className={styles.fields}>
                {contract.fields.map((field) => (
                    <ContractFieldInput
                        key={field.id}
                        field={field}
                        editable={editable}
                        onChange={(value) => handleChange(field.id, value)}
                    />
                ))}

                {contract.fields.length === 0 && (
                    <div className={styles.emptyFields}>
                        <p>No fields defined in blueprint</p>
                    </div>
                )}
            </div>
        </div>
    );
}

interface ContractFieldInputProps {
    field: ContractField;
    editable: boolean;
    onChange: (value: string | boolean | null) => void;
}

function ContractFieldInput({ field, editable, onChange }: ContractFieldInputProps) {
    const Icon = iconMap[field.type];

    const renderInput = () => {
        switch (field.type) {
            case 'text':
                return (
                    <Input
                        type="text"
                        value={(field.value as string) || ''}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                        disabled={!editable}
                    />
                );

            case 'date':
                return (
                    <Input
                        type="date"
                        value={(field.value as string) || ''}
                        onChange={(e) => onChange(e.target.value)}
                        disabled={!editable}
                    />
                );

            case 'signature':
                return (
                    <div className={styles.signatureField}>
                        <Input
                            type="text"
                            value={(field.value as string) || ''}
                            onChange={(e) => onChange(e.target.value)}
                            placeholder="Type signature"
                            disabled={!editable}
                            className={styles.signatureInput}
                        />
                        {field.value && (
                            <div className={styles.signaturePreview}>
                                {field.value as string}
                            </div>
                        )}
                    </div>
                );

            case 'checkbox':
                return (
                    <Checkbox
                        label={field.label}
                        checked={(field.value as boolean) || false}
                        onChange={(e) => onChange(e.target.checked)}
                        disabled={!editable}
                    />
                );

            default:
                return null;
        }
    };

    return (
        <div className={styles.fieldWrapper}>
            {field.type !== 'checkbox' && (
                <label className={styles.label}>
                    <Icon size={14} className={styles.labelIcon} />
                    {field.label}
                    {field.required && <span className={styles.required}>*</span>}
                </label>
            )}
            {renderInput()}
        </div>
    );
}
