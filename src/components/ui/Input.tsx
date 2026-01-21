'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

export function Input({
    label,
    error,
    helperText,
    className,
    id,
    ...props
}: InputProps) {
    const inputId = id || props.name;

    return (
        <div className={styles.wrapper}>
            {label && (
                <label htmlFor={inputId} className={styles.label}>
                    {label}
                    {props.required && <span className={styles.required}>*</span>}
                </label>
            )}
            <input
                id={inputId}
                className={cn(styles.input, error && styles.error, className)}
                {...props}
            />
            {error && <span className={styles.errorText}>{error}</span>}
            {helperText && !error && (
                <span className={styles.helperText}>{helperText}</span>
            )}
        </div>
    );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

export function Textarea({
    label,
    error,
    className,
    id,
    ...props
}: TextareaProps) {
    const textareaId = id || props.name;

    return (
        <div className={styles.wrapper}>
            {label && (
                <label htmlFor={textareaId} className={styles.label}>
                    {label}
                    {props.required && <span className={styles.required}>*</span>}
                </label>
            )}
            <textarea
                id={textareaId}
                className={cn(styles.input, styles.textarea, error && styles.error, className)}
                {...props}
            />
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: { value: string; label: string }[];
    placeholder?: string;
}

export function Select({
    label,
    error,
    options,
    placeholder,
    className,
    id,
    ...props
}: SelectProps) {
    const selectId = id || props.name;

    return (
        <div className={styles.wrapper}>
            {label && (
                <label htmlFor={selectId} className={styles.label}>
                    {label}
                    {props.required && <span className={styles.required}>*</span>}
                </label>
            )}
            <select
                id={selectId}
                className={cn(styles.input, styles.select, error && styles.error, className)}
                {...props}
            >
                {placeholder && (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                )}
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
}

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: string;
}

export function Checkbox({ label, className, id, ...props }: CheckboxProps) {
    const checkboxId = id || props.name;

    return (
        <label htmlFor={checkboxId} className={cn(styles.checkboxWrapper, className)}>
            <input
                type="checkbox"
                id={checkboxId}
                className={styles.checkbox}
                {...props}
            />
            <span className={styles.checkmark} />
            <span className={styles.checkboxLabel}>{label}</span>
        </label>
    );
}
