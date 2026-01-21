'use client';

import React from 'react';
import { ContractStatus } from '@/types';
import { useContractStore } from '@/store/contractStore';
import { getAvailableTransitions, canRevoke, getNextStatus } from '@/lib/lifecycle';
import { Button } from '@/components/ui';
import { Check, Send, Lock, X, ChevronRight } from 'lucide-react';
import styles from './ContractActions.module.css';

interface ContractActionsProps {
    contractId: string;
    currentStatus: ContractStatus;
    onStatusChange?: (newStatus: ContractStatus) => void;
}

const actionConfig: Record<ContractStatus, { label: string; icon: React.ReactNode; variant: 'primary' | 'success' | 'secondary' }> = {
    created: { label: 'Approve', icon: <Check size={16} />, variant: 'primary' },
    approved: { label: 'Send', icon: <Send size={16} />, variant: 'primary' },
    sent: { label: 'Sign', icon: <Check size={16} />, variant: 'success' },
    signed: { label: 'Lock', icon: <Lock size={16} />, variant: 'secondary' },
    locked: { label: 'Completed', icon: <Check size={16} />, variant: 'secondary' },
    revoked: { label: 'Revoked', icon: <X size={16} />, variant: 'secondary' },
};

export function ContractActions({ contractId, currentStatus, onStatusChange }: ContractActionsProps) {
    const { changeStatus } = useContractStore();

    const nextStatus = getNextStatus(currentStatus);
    const canRevokeContract = canRevoke(currentStatus);

    const handleStatusChange = (newStatus: ContractStatus) => {
        const success = changeStatus(contractId, newStatus);
        if (success && onStatusChange) {
            onStatusChange(newStatus);
        }
    };

    if (currentStatus === 'locked' || currentStatus === 'revoked') {
        return (
            <div className={styles.completed}>
                <span className={currentStatus === 'revoked' ? styles.revokedText : ''}>
                    {currentStatus === 'locked' ? '✓ Contract Locked' : '✗ Contract Revoked'}
                </span>
            </div>
        );
    }

    return (
        <div className={styles.actions}>
            {nextStatus && (
                <Button
                    variant={actionConfig[currentStatus].variant}
                    onClick={() => handleStatusChange(nextStatus)}
                    icon={actionConfig[currentStatus].icon}
                >
                    {actionConfig[currentStatus].label}
                    <ChevronRight size={16} />
                </Button>
            )}

            {canRevokeContract && (
                <Button
                    variant="danger"
                    onClick={() => handleStatusChange('revoked')}
                    icon={<X size={16} />}
                >
                    Revoke
                </Button>
            )}
        </div>
    );
}
