export const roles=['REPORTER','TECHNICIAN','MANAGER','ADMIN'] as const; export type Role=typeof roles[number];
export const requestStatuses=['DRAFT','SUBMITTED','TRIAGED','ASSIGNED','IN_PROGRESS','ON_HOLD','AWAITING_PARTS','RESOLVED','CLOSED','REOPENED'] as const; export type RequestStatus=typeof requestStatuses[number];
export const priorities=['CRITICAL','HIGH','MEDIUM','LOW'] as const;
