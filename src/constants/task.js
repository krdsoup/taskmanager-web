export const STATUS_VALUES = ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'];
export const PRIORITY_VALUES = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
export const TASK_TYPE_VALUES = ['TASK', 'BUG', 'FEATURE', 'IMPROVEMENT'];

// Helpers: generate { value, label } arrays using t()
export function getStatuses(t) {
  return STATUS_VALUES.map((v) => ({ value: v, label: t(`status.${v}`) }));
}

export function getPriorities(t) {
  return PRIORITY_VALUES.map((v) => ({ value: v, label: t(`priority.${v}`) }));
}

export function getTaskTypes(t) {
  return TASK_TYPE_VALUES.map((v) => ({ value: v, label: t(`taskType.${v}`) }));
}
