import React, { useState } from 'react';

// ── Input ────────────────────────────────────────────────────────────────────
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, helperText, leftAddon, rightAddon, style, ...rest }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    {label && <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>{label}</label>}
    <div style={{ display: 'flex', alignItems: 'center', border: `1px solid ${error ? '#ef4444' : '#e5e7eb'}`, borderRadius: 8, overflow: 'hidden' }}>
      {leftAddon && <span style={{ padding: '0 10px', background: '#f9fafb', color: '#6b7280', fontSize: 14 }}>{leftAddon}</span>}
      <input style={{ flex: 1, padding: '9px 12px', border: 'none', outline: 'none', fontSize: 14, ...style }} {...rest} />
      {rightAddon && <span style={{ padding: '0 10px', background: '#f9fafb', color: '#6b7280', fontSize: 14 }}>{rightAddon}</span>}
    </div>
    {error && <span style={{ fontSize: 12, color: '#ef4444' }}>{error}</span>}
    {!error && helperText && <span style={{ fontSize: 12, color: '#6b7280' }}>{helperText}</span>}
  </div>
);

// ── Badge ────────────────────────────────────────────────────────────────────
export type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

const BADGE_STYLES: Record<BadgeVariant, React.CSSProperties> = {
  default: { background: '#f3f4f6', color: '#374151' },
  success: { background: '#dcfce7', color: '#166534' },
  warning: { background: '#fef3c7', color: '#92400e' },
  danger: { background: '#fee2e2', color: '#991b1b' },
  info: { background: '#dbeafe', color: '#1e40af' },
};

export const Badge: React.FC<{ variant?: BadgeVariant; children: React.ReactNode }> = ({ variant = 'default', children }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500, ...BADGE_STYLES[variant] }}>
    {children}
  </span>
);

// ── Modal ────────────────────────────────────────────────────────────────────
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

const MODAL_WIDTHS = { sm: 380, md: 520, lg: 720 };

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={onClose}>
      <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', width: '100%', maxWidth: MODAL_WIDTHS[size], margin: '1rem', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
        {title && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid #e5e7eb' }}>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{title}</h3>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#9ca3af' }}>×</button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
};

// ── Table ────────────────────────────────────────────────────────────────────
export interface Column<T> {
  key: keyof T;
  header: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
  width?: string;
}

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
  striped?: boolean;
}

export function Table<T extends Record<string, unknown>>({ columns, data, onRowClick, striped = true }: TableProps<T>) {
  return (
    <div style={{ overflowX: 'auto', border: '1px solid #e5e7eb', borderRadius: 10 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
            {columns.map(col => (
              <th key={String(col.key)} style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 500, color: '#6b7280', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', width: col.width }}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} onClick={() => onRowClick?.(row)}
              style={{ background: striped && i % 2 ? '#f9fafb' : '#fff', cursor: onRowClick ? 'pointer' : undefined, borderBottom: '1px solid #f3f4f6' }}>
              {columns.map(col => (
                <td key={String(col.key)} style={{ padding: '12px 16px', color: '#111827' }}>
                  {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
          {data.length === 0 && (
            <tr><td colSpan={columns.length} style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af' }}>No data</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
