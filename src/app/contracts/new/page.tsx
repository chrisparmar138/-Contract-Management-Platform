'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBlueprintStore } from '@/store/blueprintStore';
import { useContractStore } from '@/store/contractStore';
import { Button, Card, CardHeader, CardTitle, CardContent, Input, Select } from '@/components/ui';
import { ArrowLeft, Plus, FileText } from 'lucide-react';
import styles from './page.module.css';

export default function NewContractPage() {
    const router = useRouter();
    const { blueprints } = useBlueprintStore();
    const { createContract } = useContractStore();

    const [name, setName] = useState('');
    const [selectedBlueprintId, setSelectedBlueprintId] = useState('');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const selectedBlueprint = blueprints.find(b => b.id === selectedBlueprintId);

    const handleCreate = () => {
        if (name.trim() && selectedBlueprint) {
            const contract = createContract(name.trim(), selectedBlueprint);
            router.push(`/contracts/${contract.id}`);
        }
    };

    if (!mounted) {
        return (
            <div style={{ padding: '2rem', color: 'var(--color-text-muted)' }}>
                Loading...
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <Button variant="ghost" onClick={() => router.push('/')} icon={<ArrowLeft size={18} />}>
                    Back
                </Button>
            </div>

            <div className={styles.content}>
                <Card className={styles.formCard}>
                    <CardHeader>
                        <CardTitle>Create New Contract</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {blueprints.length === 0 ? (
                            <div className={styles.noBlueprints}>
                                <FileText size={48} className={styles.icon} />
                                <h3>No blueprints available</h3>
                                <p>You need to create a blueprint first before creating a contract.</p>
                                <Button onClick={() => router.push('/blueprints')} icon={<Plus size={18} />}>
                                    Create Blueprint
                                </Button>
                            </div>
                        ) : (
                            <div className={styles.form}>
                                <Input
                                    label="Contract Name"
                                    placeholder="e.g., John Doe Employment Contract"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />

                                <Select
                                    label="Select Blueprint"
                                    placeholder="Choose a blueprint..."
                                    value={selectedBlueprintId}
                                    onChange={(e) => setSelectedBlueprintId(e.target.value)}
                                    options={blueprints.map(bp => ({
                                        value: bp.id,
                                        label: `${bp.name} (${bp.fields.length} fields)`,
                                    }))}
                                    required
                                />

                                {selectedBlueprint && (
                                    <div className={styles.preview}>
                                        <h4>Blueprint Preview</h4>
                                        <div className={styles.previewContent}>
                                            <p><strong>Fields:</strong> {selectedBlueprint.fields.length}</p>
                                            {selectedBlueprint.description && (
                                                <p><strong>Description:</strong> {selectedBlueprint.description}</p>
                                            )}
                                            <div className={styles.fieldList}>
                                                {selectedBlueprint.fields.map(field => (
                                                    <span key={field.id} className={styles.fieldTag}>
                                                        {field.label}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className={styles.actions}>
                                    <Button variant="secondary" onClick={() => router.push('/')}>
                                        Cancel
                                    </Button>
                                    <Button
                                        onClick={handleCreate}
                                        disabled={!name.trim() || !selectedBlueprintId}
                                        icon={<Plus size={18} />}
                                    >
                                        Create Contract
                                    </Button>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
