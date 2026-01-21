'use client';

import React from 'react';
import { ContractStatus, STATUS_CONFIG } from '@/types';
import { STATUS_ORDER } from '@/lib/lifecycle';
import { Check, X } from 'lucide-react';
import styles from './StatusTimeline.module.css';
import { cn } from '@/lib/utils';

interface StatusTimelineProps {
    currentStatus: ContractStatus;
    className?: string;
}

export function StatusTimeline({ currentStatus, className }: StatusTimelineProps) {
    const isRevoked = currentStatus === 'revoked';
    const currentIndex = STATUS_ORDER.indexOf(currentStatus);

    return (
        <div className={cn(styles.timeline, className)}>
            {STATUS_ORDER.map((status, index) => {
                const config = STATUS_CONFIG[status];
                const isPast = !isRevoked && index < currentIndex;
                const isCurrent = status === currentStatus;
                const isLocked = currentStatus === 'locked' && status === 'locked';

                return (
                    <React.Fragment key={status}>
                        <div className={styles.step}>
                            <div
                                className={cn(
                                    styles.dot,
                                    isPast && styles.completed,
                                    isCurrent && styles.current,
                                    isRevoked && styles.revoked
                                )}
                                style={{
                                    '--status-color': config.color,
                                    '--status-bg': config.bgColor,
                                } as React.CSSProperties}
                            >
                                {isPast || isLocked ? (
                                    <Check size={14} />
                                ) : isRevoked && isCurrent ? (
                                    <X size={14} />
                                ) : (
                                    <span className={styles.dotInner} />
                                )}
                            </div>
                            <span
                                className={cn(
                                    styles.label,
                                    (isPast || isCurrent) && styles.activeLabel
                                )}
                            >
                                {config.label}
                            </span>
                        </div>
                        {index < STATUS_ORDER.length - 1 && (
                            <div
                                className={cn(
                                    styles.connector,
                                    isPast && styles.completedConnector
                                )}
                            />
                        )}
                    </React.Fragment>
                );
            })}

            {isRevoked && (
                <div className={styles.revokedBadge}>
                    <X size={14} />
                    <span>Revoked</span>
                </div>
            )}
        </div>
    );
}
