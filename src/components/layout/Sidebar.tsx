'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    FileText,
    FilePlus2,
    Settings,
    ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import styles from './Sidebar.module.css';

const navItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/blueprints', label: 'Blueprints', icon: FileText },
    { href: '/contracts/new', label: 'New Contract', icon: FilePlus2 },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <div className={styles.logoIcon}>
                    <FileText size={24} />
                </div>
                <span className={styles.logoText}>ContractFlow</span>
            </div>

            <nav className={styles.nav}>
                <div className={styles.navSection}>
                    <span className={styles.navLabel}>Main Menu</span>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href ||
                            (item.href !== '/' && pathname.startsWith(item.href));

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(styles.navItem, isActive && styles.active)}
                            >
                                <Icon size={20} />
                                <span>{item.label}</span>
                                {isActive && <ChevronRight size={16} className={styles.activeIcon} />}
                            </Link>
                        );
                    })}
                </div>
            </nav>

            <div className={styles.footer}>
                <button className={styles.navItem}>
                    <Settings size={20} />
                    <span>Settings</span>
                </button>
            </div>
        </aside>
    );
}
