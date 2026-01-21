'use client';

import React from 'react';
import { useContractStore } from '@/store/contractStore';
import { FileText, Clock, CheckCircle, XCircle } from 'lucide-react';
import styles from './DashboardStats.module.css';

export function DashboardStats() {
    const { contracts } = useContractStore();

    const stats = [
        {
            label: 'Total Contracts',
            value: contracts.length,
            icon: FileText,
            color: 'var(--color-primary)',
            bgColor: 'var(--color-primary-light)',
        },
        {
            label: 'Active',
            value: contracts.filter(c => ['created', 'approved', 'sent'].includes(c.status)).length,
            icon: Clock,
            color: 'var(--color-warning)',
            bgColor: 'var(--color-warning-light)',
        },
        {
            label: 'Signed',
            value: contracts.filter(c => ['signed', 'locked'].includes(c.status)).length,
            icon: CheckCircle,
            color: 'var(--color-success)',
            bgColor: 'var(--color-success-light)',
        },
        {
            label: 'Revoked',
            value: contracts.filter(c => c.status === 'revoked').length,
            icon: XCircle,
            color: 'var(--color-danger)',
            bgColor: 'var(--color-danger-light)',
        },
    ];

    return (
        <div className={styles.grid}>
            {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                    <div key={stat.label} className={styles.card}>
                        <div
                            className={styles.iconWrapper}
                            style={{
                                '--stat-color': stat.color,
                                '--stat-bg': stat.bgColor
                            } as React.CSSProperties}
                        >
                            <Icon size={24} />
                        </div>
                        <div className={styles.info}>
                            <span className={styles.value}>{stat.value}</span>
                            <span className={styles.label}>{stat.label}</span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
