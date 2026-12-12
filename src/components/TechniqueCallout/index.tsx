import React from 'react';

export type CalloutType = 'tip' | 'note' | 'warning' | 'info';

interface TechniqueCalloutProps {
  type: CalloutType;
  children: React.ReactNode;
}

const styleMap: Record<CalloutType, {cls: string; icon: string}> = {
  tip: {cls: 'callout-tip', icon: '💡'},
  note: {cls: 'callout-note', icon: 'ℹ️'},
  warning: {cls: 'callout-warning', icon: '⚠️'},
  info: {cls: 'callout-info', icon: '📌'},
};

export default function TechniqueCallout({type, children}: TechniqueCalloutProps) {
  const {cls, icon} = styleMap[type];
  return (
    <div className={cls}>
      <span className="callout-icon">{icon}</span>
      <div className="callout-body">{children}</div>
    </div>
  );
}
