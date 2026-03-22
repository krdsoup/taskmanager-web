import { useLocale } from '../../contexts/LocaleContext';
import './Badge.css';

const STATUS_CLASS = {
  TODO: 'badge-todo',
  IN_PROGRESS: 'badge-in-progress',
  IN_REVIEW: 'badge-in-review',
  DONE: 'badge-done',
};

const PRIORITY_CLASS = {
  CRITICAL: 'badge-critical',
  HIGH: 'badge-high',
  MEDIUM: 'badge-medium',
  LOW: 'badge-low',
};

const TYPE_CLASS = {
  BUG: 'badge-bug',
  TASK: 'badge-task',
  FEATURE: 'badge-feature',
  IMPROVEMENT: 'badge-improvement',
};

export default function Badge({ type, value }) {
  const { t } = useLocale();
  let className;
  let label;

  if (type === 'status') {
    className = STATUS_CLASS[value];
    label = t(`status.${value}`);
  } else if (type === 'priority') {
    className = PRIORITY_CLASS[value];
    label = t(`priority.${value}`);
  } else if (type === 'taskType') {
    className = TYPE_CLASS[value];
    label = t(`taskType.${value}`);
  }

  if (!className) {
    return <span className="badge badge-default">{value}</span>;
  }

  return (
    <span className={`badge ${className}`}>
      {label}
    </span>
  );
}
