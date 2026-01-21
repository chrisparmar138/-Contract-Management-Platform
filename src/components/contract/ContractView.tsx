'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Contract } from '@/types';
import { useContractStore } from '@/store/contractStore';
import { Card, CardHeader, CardTitle, CardContent, StatusBadge, Button, Modal, ModalFooter } from '@/components/ui';
import { StatusTimeline } from './StatusTimeline';
import { ContractForm } from './ContractForm';
import { ContractActions } from './ContractActions';
import { ArrowLeft, FileText, Calendar, Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import styles from './ContractView.module.css';

interface ContractViewProps {
    contract: Contract;
}

export function ContractView({ contract }: ContractViewProps) {
    const router = useRouter();
    const { deleteContract } = useContractStore();
    const [showDeleteModal, setShowDeleteModal] = React.useState(false);
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);

    const handleDelete = () => {
        deleteContract(contract.id);
        router.push('/');
    };

    const handleStatusChange = () => {
        forceUpdate();
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <Button variant="ghost" onClick={() => router.push('/')} icon={<ArrowLeft size={18} />}>
                    Back to Dashboard
                </Button>
                <div className={styles.headerActions}>
                    <Button
                        variant="ghost"
                        onClick={() => setShowDeleteModal(true)}
                        icon={<Trash2 size={18} />}
                    >
                        Delete
                    </Button>
                </div>
            </div>

            <div className={styles.titleSection}>
                <div className={styles.titleInfo}>
                    <h1 className={styles.title}>{contract.name}</h1>
                    <div className={styles.meta}>
                        <span className={styles.metaItem}>
                            <FileText size={14} />
                            {contract.blueprintName}
                        </span>
                        <span className={styles.metaItem}>
                            <Calendar size={14} />
                            Created {formatDate(contract.createdAt)}
                        </span>
                    </div>
                </div>
                <StatusBadge status={contract.status} size="lg" />
            </div>

            <Card className={styles.timelineCard}>
                <CardHeader>
                    <CardTitle>Contract Lifecycle</CardTitle>
                </CardHeader>
                <CardContent>
                    <StatusTimeline currentStatus={contract.status} />
                </CardContent>
            </Card>

            <div className={styles.content}>
                <div className={styles.formSection}>
                    <ContractForm contract={contract} />
                </div>

                <div className={styles.actionsSection}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Actions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ContractActions
                                contractId={contract.id}
                                currentStatus={contract.status}
                                onStatusChange={handleStatusChange}
                            />
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Modal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                title="Delete Contract"
                size="sm"
            >
                <p>Are you sure you want to delete this contract? This action cannot be undone.</p>
                <ModalFooter>
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleDelete}>
                        Delete Contract
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}
