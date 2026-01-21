'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import styles from './Tabs.module.css';

interface Tab {
    id: string;
    label: string;
    count?: number;
}

interface TabsProps {
    tabs: Tab[];
    activeTab: string;
    onChange: (tabId: string) => void;
    className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
    return (
        <div className={cn(styles.tabs, className)}>
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    className={cn(styles.tab, activeTab === tab.id && styles.active)}
                    onClick={() => onChange(tab.id)}
                >
                    {tab.label}
                    {tab.count !== undefined && (
                        <span className={styles.count}>{tab.count}</span>
                    )}
                </button>
            ))}
        </div>
    );
}
