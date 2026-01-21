import React from 'react';
import { ContractStatus, STATUS_CONFIG } from '@/types';
import { cn } from '@/lib/utils';
import styles from './StatusBadge.module.css';

interface StatusBadgeProps {
    status: ContractStatus;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export function StatusBadge({ status, size = 'md', className }: StatusBadgeProps) {
    const config = STATUS_CONFIG[status];

    return (
        <span
            className={cn(styles.badge, styles[size], className)}
            style={{
                '--badge-color': config.color,
                '--badge-bg': config.bgColor,
            } as React.CSSProperties}
        >
            <span className={styles.dot} />
            {config.label}
        </span>
    );
}
