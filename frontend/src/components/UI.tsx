import React from 'react';
import { AlertCircle, CheckCircle, XCircle, Info } from 'react-icons/fa';

interface AlertProps {
  type: 'error' | 'success' | 'warning' | 'info';
  title: string;
  message: string;
  onClose?: () => void;
}

export const Alert: React.FC<AlertProps> = ({ type, title, message, onClose }) => {
  const typeConfig = {
    error: {
      bg: 'bg-red-600/20',
      border: 'border-red-500',
      icon: <XCircle className="text-red-400" />,
      title: 'text-red-300',
    },
    success: {
      bg: 'bg-green-600/20',
      border: 'border-green-500',
      icon: <CheckCircle className="text-green-400" />,
      title: 'text-green-300',
    },
    warning: {
      bg: 'bg-yellow-600/20',
      border: 'border-yellow-500',
      icon: <AlertCircle className="text-yellow-400" />,
      title: 'text-yellow-300',
    },
    info: {
      bg: 'bg-blue-600/20',
      border: 'border-blue-500',
      icon: <Info className="text-blue-400" />,
      title: 'text-blue-300',
    },
  };

  const config = typeConfig[type];

  return (
    <div className={`${config.bg} border-l-4 ${config.border} p-4 rounded-lg flex gap-3`}>
      <div className="text-2xl flex-shrink-0 mt-1">{config.icon}</div>
      <div className="flex-1">
        <h4 className={`font-bold ${config.title} mb-1`}>{title}</h4>
        <p className="text-gray-300 text-sm">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors flex-shrink-0"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export const Skeleton: React.FC<{ width?: string; height?: string; className?: string }> = ({
  width = 'w-full',
  height = 'h-4',
  className = '',
}) => {
  return (
    <div className={`${width} ${height} ${className} bg-white/10 rounded animate-pulse`} />
  );
};

export const Badge: React.FC<{ text: string; color?: 'primary' | 'success' | 'warning' | 'error' }> = ({
  text,
  color = 'primary',
}) => {
  const colors = {
    primary: 'bg-primary-600/30 text-primary-300',
    success: 'bg-green-600/30 text-green-300',
    warning: 'bg-yellow-600/30 text-yellow-300',
    error: 'bg-red-600/30 text-red-300',
  };

  return <span className={`${colors[color]} px-3 py-1 rounded-full text-xs font-semibold`}>{text}</span>;
};
