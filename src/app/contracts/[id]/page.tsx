'use client';

import { useParams, useRouter } from 'next/navigation';
import { useContractStore } from '@/store/contractStore';
import { ContractView } from '@/components/contract/ContractView';
import { Button } from '@/components/ui';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ContractDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [isHydrated, setIsHydrated] = useState(false);

    // Wait for Zustand store to hydrate from localStorage
    useEffect(() => {
        const unsubscribe = useContractStore.persist.onFinishHydration(() => {
            setIsHydrated(true);
        });

        // If already hydrated, set immediately
        if (useContractStore.persist.hasHydrated()) {
            setIsHydrated(true);
        }

        return () => {
            unsubscribe();
        };
    }, []);

    const contractId = params.id as string;
    const contract = useContractStore((state) => state.getContractById(contractId));

    if (!isHydrated) {
        return (
            <div style={{ padding: '2rem', color: 'var(--color-text-muted)' }}>
                Loading...
            </div>
        );
    }

    if (!contract) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>Contract not found</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                    The contract you&apos;re looking for doesn&apos;t exist.
                </p>
                <Button onClick={() => router.push('/')} icon={<ArrowLeft size={18} />}>
                    Back to Dashboard
                </Button>
            </div>
        );
    }

    return <ContractView contract={contract} />;
}
