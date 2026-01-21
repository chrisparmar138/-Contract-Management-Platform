'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useContractStore } from '@/store/contractStore';
import { DashboardStats } from '@/components/dashboard/DashboardStats';
import { ContractTable } from '@/components/dashboard/ContractTable';
import { Button } from '@/components/ui';
import { StatusFilter } from '@/types';
import { Plus, Loader2 } from 'lucide-react';
import { useHydration } from '@/lib/useHydration';
import styles from './page.module.css';

export default function DashboardPage() {
  const isHydrated = useHydration();
  const [filter, setFilter] = useState<StatusFilter>('all');
  const { getFilteredContracts } = useContractStore();

  const filteredContracts = getFilteredContracts(filter);

  if (!isHydrated) {
    return (
      <div className={styles.container} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Loader2 size={32} style={{ animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>Manage and track your contracts</p>
        </div>
        <Link href="/contracts/new">
          <Button icon={<Plus size={18} />}>
            New Contract
          </Button>
        </Link>
      </div>

      <DashboardStats />

      <div className={styles.tableSection}>
        <h2 className={styles.sectionTitle}>Contracts</h2>
        <ContractTable
          contracts={filteredContracts}
          filter={filter}
          onFilterChange={setFilter}
        />
      </div>
    </div>
  );
}
