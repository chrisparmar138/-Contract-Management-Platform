'use client';

import React, { useState } from 'react';
import { BlueprintField } from '@/types';
import { Type, Calendar, Pen, CheckSquare, GripVertical, Settings, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui';
import styles from './DraggableField.module.css';

const iconMap = {
    text: Type,
    date: Calendar,
    signature: Pen,
    checkbox: CheckSquare,
};

interface DraggableFieldProps {
    field: BlueprintField;
    isSelected: boolean;
    onClick: () => void;
    onEdit: () => void;
    onDelete: () => void;
    onDragEnd: (delta: { x: number; y: number }) => void;
}

export function DraggableField({
    field,
    isSelected,
    onClick,
    onEdit,
    onDelete,
    onDragEnd
}: DraggableFieldProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [startPos, setStartPos] = useState({ x: 0, y: 0 });

    const Icon = iconMap[field.type];

    const handleMouseDown = (e: React.MouseEvent) => {
        if ((e.target as HTMLElement).closest('button')) return;

        setIsDragging(true);
        setStartPos({ x: e.clientX, y: e.clientY });

        const handleMouseMove = (moveEvent: MouseEvent) => {
            // Visual feedback during drag could be added here
        };

        const handleMouseUp = (upEvent: MouseEvent) => {
            setIsDragging(false);
            const deltaX = upEvent.clientX - startPos.x;
            const deltaY = upEvent.clientY - startPos.y;

            if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
                onDragEnd({ x: deltaX, y: deltaY });
            }

            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    return (
        <div
            className={`${styles.field} ${isSelected ? styles.selected : ''} ${isDragging ? styles.dragging : ''}`}
            style={{
                transform: `translate(${field.position.x}px, ${field.position.y}px)`,
            }}
            onClick={onClick}
            onMouseDown={handleMouseDown}
        >
            <div className={styles.dragHandle}>
                <GripVertical size={16} />
            </div>

            <div className={styles.fieldIcon}>
                <Icon size={16} />
            </div>

            <div className={styles.fieldInfo}>
                <span className={styles.fieldLabel}>
                    {field.label}
                    {field.required && <span className={styles.required}>*</span>}
                </span>
                <span className={styles.fieldType}>{field.type}</span>
            </div>

            {isSelected && (
                <div className={styles.actions}>
                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); onEdit(); }}>
                        <Settings size={14} />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); onDelete(); }}>
                        <Trash2 size={14} />
                    </Button>
                </div>
            )}
        </div>
    );
}
