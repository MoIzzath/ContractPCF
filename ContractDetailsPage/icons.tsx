import * as React from "react";

export const DocumentIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M14 3v6h6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CalendarIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="3"
      y="5"
      width="18"
      height="16"
      rx="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M16 3v4M8 3v4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const DollarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 1v22" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M17 5H9.5a3.5 3.5 0 000 7H14a3 3 0 010 6H6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const WarningIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12 9v4M12 17h.01" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const TagIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L3.41 13.41a2 2 0 010-2.83L10.59 3.41a2 2 0 012.83 0l6.17 6.17a2 2 0 010 2.83z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M7.5 7.5h.01" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const PeopleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M23 21v-2a4 4 0 00-3-3.87"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 3.13a4 4 0 010 7.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CollaborationIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FolderIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22 19a2 2 0 01-2.41-2.06l-.5-9A2 2 0 0017.12 5H5a2 2 0 00-2 2v10a2 2 0 002 2h14.12z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LinkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 14a4 4 0 005.66 0l1.41-1.41a4 4 0 00-5.66-5.66l-1.41 1.41"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 10a4 4 0 00-5.66 0L6.93 11.41a4 4 0 005.66 5.66L14 16"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
