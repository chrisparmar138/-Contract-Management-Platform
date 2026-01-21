'use client';

import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { FieldType, FIELD_TYPE_CONFIG } from '@/types';
import { Type, Calendar, Pen, CheckSquare } from 'lucide-react';
import styles from './FieldPalette.module.css';

const fieldTypes: FieldType[] = ['text', 'date', 'signature', 'checkbox'];

const iconMap = {
    text: Type,
    date: Calendar,
    signature: Pen,
    checkbox: CheckSquare,
};

export function FieldPalette() {
    return (
        <div className={styles.palette}>
            <h3 className={styles.title}>Field Types</h3>
            <p className={styles.subtitle}>Drag to add fields</p>

            <div className={styles.fields}>
                {fieldTypes.map((type) => (
                    <DraggablePaletteItem key={type} type={type} />
                ))}
            </div>
        </div>
    );
}

interface DraggablePaletteItemProps {
    type: FieldType;
}

function DraggablePaletteItem({ type }: DraggablePaletteItemProps) {
    const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
        id: type,
    });

    const Icon = iconMap[type];
    const config = FIELD_TYPE_CONFIG[type];

    return (
        <div
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            className={`${styles.fieldItem} ${isDragging ? styles.dragging : ''}`}
        >
            <div className={styles.fieldIcon}>
                <Icon size={20} />
            </div>
            <span className={styles.fieldLabel}>{config.label}</span>
        </div>
    );
}
