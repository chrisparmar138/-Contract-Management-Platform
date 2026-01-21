import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Contract, ContractStatus, ContractField, Blueprint, StatusFilter } from '@/types';
import { generateId, getCurrentTimestamp } from '@/lib/utils';
import { canTransition, isEditable } from '@/lib/lifecycle';

interface ContractStore {
    contracts: Contract[];

    // Actions
    createContract: (name: string, blueprint: Blueprint) => Contract;
    updateContract: (id: string, updates: Partial<Omit<Contract, 'id' | 'createdAt' | 'blueprintId' | 'blueprintName'>>) => boolean;
    deleteContract: (id: string) => void;
    getContractById: (id: string) => Contract | undefined;

    // Status actions
    changeStatus: (id: string, newStatus: ContractStatus) => boolean;

    // Field value actions
    updateFieldValue: (contractId: string, fieldId: string, value: string | boolean | null) => boolean;

    // Query actions
    getContractsByStatus: (status: ContractStatus) => Contract[];
    getFilteredContracts: (filter: StatusFilter) => Contract[];
}

export const useContractStore = create<ContractStore>()(
    persist(
        (set, get) => ({
            contracts: [],

            createContract: (name, blueprint) => {
                // Create contract fields from blueprint fields with empty values
                const contractFields: ContractField[] = blueprint.fields.map((field) => ({
                    ...field,
                    value: field.type === 'checkbox' ? false : null,
                }));

                const newContract: Contract = {
                    id: generateId(),
                    name,
                    blueprintId: blueprint.id,
                    blueprintName: blueprint.name,
                    status: 'created',
                    fields: contractFields,
                    createdAt: getCurrentTimestamp(),
                    updatedAt: getCurrentTimestamp(),
                };

                set((state) => ({
                    contracts: [...state.contracts, newContract],
                }));

                return newContract;
            },

            updateContract: (id, updates) => {
                const contract = get().contracts.find((c) => c.id === id);
                if (!contract || !isEditable(contract.status)) {
                    return false;
                }

                set((state) => ({
                    contracts: state.contracts.map((c) =>
                        c.id === id
                            ? { ...c, ...updates, updatedAt: getCurrentTimestamp() }
                            : c
                    ),
                }));

                return true;
            },

            deleteContract: (id) => {
                set((state) => ({
                    contracts: state.contracts.filter((c) => c.id !== id),
                }));
            },

            getContractById: (id) => {
                return get().contracts.find((c) => c.id === id);
            },

            changeStatus: (id, newStatus) => {
                const contract = get().contracts.find((c) => c.id === id);
                if (!contract) return false;

                if (!canTransition(contract.status, newStatus)) {
                    return false;
                }

                set((state) => ({
                    contracts: state.contracts.map((c) =>
                        c.id === id
                            ? { ...c, status: newStatus, updatedAt: getCurrentTimestamp() }
                            : c
                    ),
                }));

                return true;
            },

            updateFieldValue: (contractId, fieldId, value) => {
                const contract = get().contracts.find((c) => c.id === contractId);
                if (!contract || !isEditable(contract.status)) {
                    return false;
                }

                set((state) => ({
                    contracts: state.contracts.map((c) =>
                        c.id === contractId
                            ? {
                                ...c,
                                fields: c.fields.map((f) =>
                                    f.id === fieldId ? { ...f, value } : f
                                ),
                                updatedAt: getCurrentTimestamp(),
                            }
                            : c
                    ),
                }));

                return true;
            },

            getContractsByStatus: (status) => {
                return get().contracts.filter((c) => c.status === status);
            },

            getFilteredContracts: (filter) => {
                const contracts = get().contracts;

                switch (filter) {
                    case 'active':
                        // Active = created, approved, sent (in progress)
                        return contracts.filter((c) =>
                            ['created', 'approved', 'sent'].includes(c.status)
                        );
                    case 'pending':
                        // Pending = created, approved (awaiting action)
                        return contracts.filter((c) =>
                            ['created', 'approved'].includes(c.status)
                        );
                    case 'signed':
                        // Signed = signed or locked
                        return contracts.filter((c) =>
                            ['signed', 'locked'].includes(c.status)
                        );
                    case 'all':
                    default:
                        return contracts;
                }
            },
        }),
        {
            name: 'contract-storage',
        }
    )
);
