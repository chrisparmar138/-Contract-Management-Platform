'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useBlueprintStore } from '@/store/blueprintStore';
import { useContractStore } from '@/store/contractStore';
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Modal, ModalFooter, Input } from '@/components/ui';
import { Plus, Edit, Trash2, FileText, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import styles from './BlueprintList.module.css';

export function BlueprintList() {
    const { blueprints, addBlueprint, deleteBlueprint } = useBlueprintStore();
    const { contracts } = useContractStore();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newBlueprintName, setNewBlueprintName] = useState('');
    const [newBlueprintDescription, setNewBlueprintDescription] = useState('');
    const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

    const handleCreate = () => {
        if (newBlueprintName.trim()) {
            addBlueprint(newBlueprintName.trim(), newBlueprintDescription.trim() || undefined);
            setNewBlueprintName('');
            setNewBlueprintDescription('');
            setIsCreateModalOpen(false);
        }
    };

    const handleDelete = (id: string) => {
        deleteBlueprint(id);
        setDeleteConfirmId(null);
    };

    const getContractCount = (blueprintId: string) => {
        return contracts.filter(c => c.blueprintId === blueprintId).length;
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Blueprints</h1>
                    <p className={styles.subtitle}>Create and manage reusable contract templates</p>
                </div>
                <Button icon={<Plus size={18} />} onClick={() => setIsCreateModalOpen(true)}>
                    New Blueprint
                </Button>
            </div>

            {blueprints.length === 0 ? (
                <Card className={styles.emptyState}>
                    <CardContent>
                        <div className={styles.emptyIcon}>
                            <FileText size={48} />
                        </div>
                        <h3>No blueprints yet</h3>
                        <p>Create your first blueprint to start building contracts</p>
                        <Button onClick={() => setIsCreateModalOpen(true)} icon={<Plus size={18} />}>
                            Create Blueprint
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <div className={styles.grid}>
                    {blueprints.map((blueprint) => (
                        <Card key={blueprint.id} hover className={styles.blueprintCard}>
                            <CardHeader>
                                <CardTitle>{blueprint.name}</CardTitle>
                                {blueprint.description && (
                                    <CardDescription>{blueprint.description}</CardDescription>
                                )}
                            </CardHeader>
                            <CardContent>
                                <div className={styles.stats}>
                                    <div className={styles.stat}>
                                        <FileText size={16} />
                                        <span>{blueprint.fields.length} fields</span>
                                    </div>
                                    <div className={styles.stat}>
                                        <Calendar size={16} />
                                        <span>{formatDate(blueprint.createdAt)}</span>
                                    </div>
                                </div>
                                <div className={styles.contractCount}>
                                    {getContractCount(blueprint.id)} contracts created
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Link href={`/blueprints/${blueprint.id}/edit`}>
                                    <Button variant="secondary" size="sm" icon={<Edit size={14} />}>
                                        Edit
                                    </Button>
                                </Link>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    icon={<Trash2 size={14} />}
                                    onClick={() => setDeleteConfirmId(blueprint.id)}
                                >
                                    Delete
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}

            {/* Create Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Create New Blueprint"
            >
                <div className={styles.form}>
                    <Input
                        label="Blueprint Name"
                        placeholder="e.g., Employment Contract"
                        value={newBlueprintName}
                        onChange={(e) => setNewBlueprintName(e.target.value)}
                        required
                    />
                    <Input
                        label="Description (optional)"
                        placeholder="Brief description of this template"
                        value={newBlueprintDescription}
                        onChange={(e) => setNewBlueprintDescription(e.target.value)}
                    />
                </div>
                <ModalFooter>
                    <Button variant="secondary" onClick={() => setIsCreateModalOpen(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleCreate} disabled={!newBlueprintName.trim()}>
                        Create Blueprint
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={deleteConfirmId !== null}
                onClose={() => setDeleteConfirmId(null)}
                title="Delete Blueprint"
                size="sm"
            >
                <p>Are you sure you want to delete this blueprint? This action cannot be undone.</p>
                <ModalFooter>
                    <Button variant="secondary" onClick={() => setDeleteConfirmId(null)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}>
                        Delete
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}
