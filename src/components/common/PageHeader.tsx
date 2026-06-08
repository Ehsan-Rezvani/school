import React from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 space-y-4 sm:space-y-0">
      <div>
        <h1 className="text-2xl font-semibold text-foreground tracking-tight text-balance">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-muted-foreground mt-1 text-pretty max-w-prose">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0 flex items-center space-x-2">{action}</div>}
    </div>
  );
}
