import { ContractStatus } from '@/types';

// Valid state transitions for contract lifecycle
export const VALID_TRANSITIONS: Record<ContractStatus, ContractStatus[]> = {
    created: ['approved', 'revoked'],
    approved: ['sent', 'revoked'],
    sent: ['signed', 'revoked'],
    signed: ['locked'],
    locked: [],
    revoked: [],
};

// Check if a status transition is valid
export function canTransition(from: ContractStatus, to: ContractStatus): boolean {
    return VALID_TRANSITIONS[from]?.includes(to) ?? false;
}

// Get available next statuses from current status
export function getAvailableTransitions(current: ContractStatus): ContractStatus[] {
    return VALID_TRANSITIONS[current] || [];
}

// Check if contract can be edited based on status
export function isEditable(status: ContractStatus): boolean {
    return status !== 'locked' && status !== 'revoked';
}

// Get the next status in the main flow (excludes revoke)
export function getNextStatus(current: ContractStatus): ContractStatus | null {
    const mainFlow: ContractStatus[] = ['created', 'approved', 'sent', 'signed', 'locked'];
    const currentIndex = mainFlow.indexOf(current);

    if (currentIndex >= 0 && currentIndex < mainFlow.length - 1) {
        return mainFlow[currentIndex + 1];
    }
    return null;
}

// Check if revoke is available for this status
export function canRevoke(status: ContractStatus): boolean {
    return ['created', 'approved', 'sent'].includes(status);
}

// Status progression order for timeline display
export const STATUS_ORDER: ContractStatus[] = ['created', 'approved', 'sent', 'signed', 'locked'];
