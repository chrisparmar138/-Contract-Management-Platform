'use client';

import { useParams, useRouter } from 'next/navigation';
import { useBlueprintStore } from '@/store/blueprintStore';
import { BlueprintEditor } from '@/components/blueprint/BlueprintEditor';
import { Button } from '@/components/ui';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function EditBlueprintPage() {
    const params = useParams();
    const router = useRouter();
    const { getBlueprintById } = useBlueprintStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div style={{ padding: '2rem', color: 'var(--color-text-muted)' }}>
                Loading...
            </div>
        );
    }

    const blueprintId = params.id as string;
    const blueprint = getBlueprintById(blueprintId);

    if (!blueprint) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>Blueprint not found</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                    The blueprint you&apos;re looking for doesn&apos;t exist.
                </p>
                <Button onClick={() => router.push('/blueprints')} icon={<ArrowLeft size={18} />}>
                    Back to Blueprints
                </Button>
            </div>
        );
    }

    return <BlueprintEditor blueprint={blueprint} />;
}
