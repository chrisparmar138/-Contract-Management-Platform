'use client';

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
    DndContext,
    DragEndEvent,
    DragOverlay,
    DragStartEvent,
    MouseSensor,
    TouchSensor,
    useSensor,
    useSensors,
    useDroppable,
} from '@dnd-kit/core';
import { useBlueprintStore } from '@/store/blueprintStore';
import { Blueprint, BlueprintField, FieldType, FIELD_TYPE_CONFIG } from '@/types';
import { Button, Input, Modal, ModalFooter, Select } from '@/components/ui';
import { FieldPalette } from './FieldPalette';
import { DraggableField } from './DraggableField';
import { Save, ArrowLeft, Trash2, Settings } from 'lucide-react';
import { generateId } from '@/lib/utils';
import styles from './BlueprintEditor.module.css';

interface BlueprintEditorProps {
    blueprint: Blueprint;
}

export function BlueprintEditor({ blueprint }: BlueprintEditorProps) {
    const router = useRouter();
    const { updateBlueprint, addField, updateField, removeField, updateFieldPosition } = useBlueprintStore();

    const [name, setName] = useState(blueprint.name);
    const [description, setDescription] = useState(blueprint.description || '');
    const [activeId, setActiveId] = useState<string | null>(null);
    const [selectedField, setSelectedField] = useState<BlueprintField | null>(null);
    const [editingField, setEditingField] = useState<BlueprintField | null>(null);

    const sensors = useSensors(
        useSensor(MouseSensor, {
            activationConstraint: {
                distance: 5,
            },
        }),
        useSensor(TouchSensor, {
            activationConstraint: {
                delay: 250,
                tolerance: 5,
            },
        })
    );

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);

        if (over?.id === 'canvas') {
            // Check if dragging from palette (new field)
            if (Object.keys(FIELD_TYPE_CONFIG).includes(active.id as FieldType)) {
                const fieldType = active.id as FieldType;
                const config = FIELD_TYPE_CONFIG[fieldType];
                const rect = (over.rect as DOMRect);

                // Get drop coordinates relative to canvas
                const dropX = Math.max(0, Math.min(600, (event.delta?.x || 0) + 50));
                const dropY = Math.max(0, (blueprint.fields.length * 80) + 20);

                addField(blueprint.id, {
                    type: fieldType,
                    label: config.label,
                    position: { x: dropX, y: dropY },
                    required: false,
                });
            }
        }
    };

    const handleFieldDrag = (fieldId: string, delta: { x: number; y: number }) => {
        const field = blueprint.fields.find(f => f.id === fieldId);
        if (field) {
            const newX = Math.max(0, Math.min(600, field.position.x + delta.x));
            const newY = Math.max(0, field.position.y + delta.y);
            updateFieldPosition(blueprint.id, fieldId, { x: newX, y: newY });
        }
    };

    const handleSave = () => {
        updateBlueprint(blueprint.id, {
            name,
            description: description || undefined,
        });
        router.push('/blueprints');
    };

    const handleFieldEdit = (field: BlueprintField) => {
        setEditingField({ ...field });
    };

    const handleFieldSave = () => {
        if (editingField) {
            updateField(blueprint.id, editingField.id, {
                label: editingField.label,
                type: editingField.type,
                required: editingField.required,
            });
            setEditingField(null);
        }
    };

    const handleFieldDelete = (fieldId: string) => {
        removeField(blueprint.id, fieldId);
        setSelectedField(null);
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <Button variant="ghost" onClick={() => router.push('/blueprints')} icon={<ArrowLeft size={18} />}>
                    Back
                </Button>
                <div className={styles.headerInfo}>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={styles.titleInput}
                        placeholder="Blueprint Name"
                    />
                </div>
                <Button onClick={handleSave} icon={<Save size={18} />}>
                    Save Blueprint
                </Button>
            </div>

            <div className={styles.descriptionRow}>
                <Input
                    placeholder="Add a description for this blueprint..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <DndContext
                sensors={sensors}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <div className={styles.workspace}>
                    <FieldPalette />

                    <BlueprintCanvas
                        blueprint={blueprint}
                        onFieldClick={setSelectedField}
                        onFieldEdit={handleFieldEdit}
                        onFieldDelete={handleFieldDelete}
                        onFieldDrag={handleFieldDrag}
                        selectedFieldId={selectedField?.id}
                    />
                </div>

                <DragOverlay>
                    {activeId && Object.keys(FIELD_TYPE_CONFIG).includes(activeId as FieldType) && (
                        <div className={styles.dragPreview}>
                            {FIELD_TYPE_CONFIG[activeId as FieldType].label}
                        </div>
                    )}
                </DragOverlay>
            </DndContext>

            {/* Field Edit Modal */}
            <Modal
                isOpen={editingField !== null}
                onClose={() => setEditingField(null)}
                title="Edit Field"
                size="sm"
            >
                {editingField && (
                    <div className={styles.fieldForm}>
                        <Input
                            label="Field Label"
                            value={editingField.label}
                            onChange={(e) => setEditingField({ ...editingField, label: e.target.value })}
                        />
                        <Select
                            label="Field Type"
                            value={editingField.type}
                            onChange={(e) => setEditingField({ ...editingField, type: e.target.value as FieldType })}
                            options={[
                                { value: 'text', label: 'Text Field' },
                                { value: 'date', label: 'Date Field' },
                                { value: 'signature', label: 'Signature' },
                                { value: 'checkbox', label: 'Checkbox' },
                            ]}
                        />
                        <label className={styles.checkboxLabel}>
                            <input
                                type="checkbox"
                                checked={editingField.required || false}
                                onChange={(e) => setEditingField({ ...editingField, required: e.target.checked })}
                            />
                            Required field
                        </label>
                    </div>
                )}
                <ModalFooter>
                    <Button variant="secondary" onClick={() => setEditingField(null)}>
                        Cancel
                    </Button>
                    <Button onClick={handleFieldSave}>
                        Save Changes
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}

interface BlueprintCanvasProps {
    blueprint: Blueprint;
    onFieldClick: (field: BlueprintField) => void;
    onFieldEdit: (field: BlueprintField) => void;
    onFieldDelete: (fieldId: string) => void;
    onFieldDrag: (fieldId: string, delta: { x: number; y: number }) => void;
    selectedFieldId?: string;
}

function BlueprintCanvas({
    blueprint,
    onFieldClick,
    onFieldEdit,
    onFieldDelete,
    onFieldDrag,
    selectedFieldId
}: BlueprintCanvasProps) {
    const { setNodeRef, isOver } = useDroppable({
        id: 'canvas',
    });

    return (
        <div
            ref={setNodeRef}
            className={`${styles.canvas} ${isOver ? styles.canvasOver : ''}`}
        >
            <div className={styles.canvasHeader}>
                <span>Contract Preview</span>
                <span className={styles.fieldCount}>{blueprint.fields.length} fields</span>
            </div>

            <div className={styles.canvasContent}>
                {blueprint.fields.length === 0 ? (
                    <div className={styles.canvasEmpty}>
                        <p>Drag fields from the palette to add them to your blueprint</p>
                    </div>
                ) : (
                    blueprint.fields.map((field) => (
                        <DraggableField
                            key={field.id}
                            field={field}
                            isSelected={selectedFieldId === field.id}
                            onClick={() => onFieldClick(field)}
                            onEdit={() => onFieldEdit(field)}
                            onDelete={() => onFieldDelete(field.id)}
                            onDragEnd={(delta) => onFieldDrag(field.id, delta)}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
