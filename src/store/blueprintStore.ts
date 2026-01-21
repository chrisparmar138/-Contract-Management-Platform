import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Blueprint, BlueprintField } from '@/types';
import { generateId, getCurrentTimestamp } from '@/lib/utils';

interface BlueprintStore {
    blueprints: Blueprint[];

    // Actions
    addBlueprint: (name: string, description?: string) => Blueprint;
    updateBlueprint: (id: string, updates: Partial<Omit<Blueprint, 'id' | 'createdAt'>>) => void;
    deleteBlueprint: (id: string) => void;
    getBlueprintById: (id: string) => Blueprint | undefined;

    // Field actions
    addField: (blueprintId: string, field: Omit<BlueprintField, 'id'>) => void;
    updateField: (blueprintId: string, fieldId: string, updates: Partial<BlueprintField>) => void;
    removeField: (blueprintId: string, fieldId: string) => void;
    updateFieldPosition: (blueprintId: string, fieldId: string, position: { x: number; y: number }) => void;
}

export const useBlueprintStore = create<BlueprintStore>()(
    persist(
        (set, get) => ({
            blueprints: [],

            addBlueprint: (name, description) => {
                const newBlueprint: Blueprint = {
                    id: generateId(),
                    name,
                    description,
                    fields: [],
                    createdAt: getCurrentTimestamp(),
                    updatedAt: getCurrentTimestamp(),
                };

                set((state) => ({
                    blueprints: [...state.blueprints, newBlueprint],
                }));

                return newBlueprint;
            },

            updateBlueprint: (id, updates) => {
                set((state) => ({
                    blueprints: state.blueprints.map((bp) =>
                        bp.id === id
                            ? { ...bp, ...updates, updatedAt: getCurrentTimestamp() }
                            : bp
                    ),
                }));
            },

            deleteBlueprint: (id) => {
                set((state) => ({
                    blueprints: state.blueprints.filter((bp) => bp.id !== id),
                }));
            },

            getBlueprintById: (id) => {
                return get().blueprints.find((bp) => bp.id === id);
            },

            addField: (blueprintId, field) => {
                const newField: BlueprintField = {
                    ...field,
                    id: generateId(),
                };

                set((state) => ({
                    blueprints: state.blueprints.map((bp) =>
                        bp.id === blueprintId
                            ? {
                                ...bp,
                                fields: [...bp.fields, newField],
                                updatedAt: getCurrentTimestamp(),
                            }
                            : bp
                    ),
                }));
            },

            updateField: (blueprintId, fieldId, updates) => {
                set((state) => ({
                    blueprints: state.blueprints.map((bp) =>
                        bp.id === blueprintId
                            ? {
                                ...bp,
                                fields: bp.fields.map((f) =>
                                    f.id === fieldId ? { ...f, ...updates } : f
                                ),
                                updatedAt: getCurrentTimestamp(),
                            }
                            : bp
                    ),
                }));
            },

            removeField: (blueprintId, fieldId) => {
                set((state) => ({
                    blueprints: state.blueprints.map((bp) =>
                        bp.id === blueprintId
                            ? {
                                ...bp,
                                fields: bp.fields.filter((f) => f.id !== fieldId),
                                updatedAt: getCurrentTimestamp(),
                            }
                            : bp
                    ),
                }));
            },

            updateFieldPosition: (blueprintId, fieldId, position) => {
                set((state) => ({
                    blueprints: state.blueprints.map((bp) =>
                        bp.id === blueprintId
                            ? {
                                ...bp,
                                fields: bp.fields.map((f) =>
                                    f.id === fieldId ? { ...f, position } : f
                                ),
                                updatedAt: getCurrentTimestamp(),
                            }
                            : bp
                    ),
                }));
            },
        }),
        {
            name: 'blueprint-storage',
        }
    )
);
