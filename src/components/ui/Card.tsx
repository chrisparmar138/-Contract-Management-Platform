import React from 'react';
import { cn } from '@/lib/utils';
import styles from './Card.module.css';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
    padding?: 'sm' | 'md' | 'lg';
}

export function Card({
    children,
    className,
    hover = false,
    padding = 'md'
}: CardProps) {
    return (
        <div
            className={cn(
                styles.card,
                hover && styles.hover,
                styles[`padding-${padding}`],
                className
            )}
        >
            {children}
        </div>
    );
}

interface CardHeaderProps {
    children: React.ReactNode;
    className?: string;
    actions?: React.ReactNode;
}

export function CardHeader({ children, className, actions }: CardHeaderProps) {
    return (
        <div className={cn(styles.header, className)}>
            <div className={styles.headerContent}>{children}</div>
            {actions && <div className={styles.headerActions}>{actions}</div>}
        </div>
    );
}

interface CardTitleProps {
    children: React.ReactNode;
    className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
    return <h3 className={cn(styles.title, className)}>{children}</h3>;
}

interface CardDescriptionProps {
    children: React.ReactNode;
    className?: string;
}

export function CardDescription({ children, className }: CardDescriptionProps) {
    return <p className={cn(styles.description, className)}>{children}</p>;
}

interface CardContentProps {
    children: React.ReactNode;
    className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
    return <div className={cn(styles.content, className)}>{children}</div>;
}

interface CardFooterProps {
    children: React.ReactNode;
    className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
    return <div className={cn(styles.footer, className)}>{children}</div>;
}
