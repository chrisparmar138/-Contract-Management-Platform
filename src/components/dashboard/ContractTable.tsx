'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Contract, StatusFilter, ContractStatus } from '@/types';
import { StatusBadge, Button, Tabs } from '@/components/ui';
import { Eye, ChevronUp, ChevronDown } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import styles from './ContractTable.module.css';

interface ContractTableProps {
    contracts: Contract[];
    filter: StatusFilter;
    onFilterChange: (filter: StatusFilter) => void;
}

type SortField = 'name' | 'blueprintName' | 'status' | 'createdAt';
type SortDirection = 'asc' | 'desc';

const filterTabs = [
    { id: 'all' as StatusFilter, label: 'All' },
    { id: 'active' as StatusFilter, label: 'Active' },
    { id: 'pending' as StatusFilter, label: 'Pending' },
    { id: 'signed' as StatusFilter, label: 'Signed' },
];

export function ContractTable({ contracts, filter, onFilterChange }: ContractTableProps) {
    const [sortField, setSortField] = useState<SortField>('createdAt');
    const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const sortedContracts = [...contracts].sort((a, b) => {
        let comparison = 0;

        switch (sortField) {
            case 'name':
                comparison = a.name.localeCompare(b.name);
                break;
            case 'blueprintName':
                comparison = a.blueprintName.localeCompare(b.blueprintName);
                break;
            case 'status':
                comparison = a.status.localeCompare(b.status);
                break;
            case 'createdAt':
                comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
                break;
        }

        return sortDirection === 'asc' ? comparison : -comparison;
    });

    const tabsWithCount = filterTabs.map(tab => ({
        ...tab,
        count: tab.id === 'all' ? contracts.length : undefined,
    }));

    const renderSortIcon = (field: SortField) => {
        if (sortField !== field) return null;
        return sortDirection === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />;
    };

    return (
        <div className={styles.container}>
            <div className={styles.filters}>
                <Tabs
                    tabs={tabsWithCount}
                    activeTab={filter}
                    onChange={(id) => onFilterChange(id as StatusFilter)}
                />
            </div>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th onClick={() => handleSort('name')} className={styles.sortable}>
                                <span>Contract Name {renderSortIcon('name')}</span>
                            </th>
                            <th onClick={() => handleSort('blueprintName')} className={styles.sortable}>
                                <span>Blueprint {renderSortIcon('blueprintName')}</span>
                            </th>
                            <th onClick={() => handleSort('status')} className={styles.sortable}>
                                <span>Status {renderSortIcon('status')}</span>
                            </th>
                            <th onClick={() => handleSort('createdAt')} className={styles.sortable}>
                                <span>Created {renderSortIcon('createdAt')}</span>
                            </th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedContracts.length === 0 ? (
                            <tr>
                                <td colSpan={5} className={styles.emptyRow}>
                                    No contracts found
                                </td>
                            </tr>
                        ) : (
                            sortedContracts.map((contract) => (
                                <tr key={contract.id}>
                                    <td className={styles.nameCell}>
                                        <Link href={`/contracts/${contract.id}`} className={styles.contractLink}>
                                            {contract.name}
                                        </Link>
                                    </td>
                                    <td className={styles.blueprintCell}>
                                        {contract.blueprintName}
                                    </td>
                                    <td>
                                        <StatusBadge status={contract.status} size="sm" />
                                    </td>
                                    <td className={styles.dateCell}>
                                        {formatDate(contract.createdAt)}
                                    </td>
                                    <td>
                                        <Link href={`/contracts/${contract.id}`} className={styles.viewLink}>
                                            <Eye size={14} />
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
