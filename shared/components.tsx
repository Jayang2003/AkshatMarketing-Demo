import React from 'react';
export function Badge({children, tone='neutral'}:{children:React.ReactNode;tone?:string}) { return <span className={`badge ${tone}`}>{children}</span> }
export function PageHeader({eyebrow,title,description,action}:{eyebrow:string;title:string;description:string;action?:React.ReactNode}) { return <div className="page-header"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div> }
export function EmptyState({title,description}:{title:string;description:string}) { return <div className="empty"><div className="empty-icon">?</div><h3>{title}</h3><p>{description}</p></div> }
