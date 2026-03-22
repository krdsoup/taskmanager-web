export default {
  // Common
  common: {
    save: 'Save',
    saving: 'Saving...',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    create: 'Create',
    close: 'Close',
    loading: 'Loading...',
    confirm: 'Confirm',
    search: 'Search',
    yes: 'Yes',
    no: 'No',
    none: 'None',
    unassigned: 'Unassigned',
    unknown: 'Unknown',
    selectAll: 'Select All',
    markdownSupported: 'Markdown is supported.',
    noResults: 'No results found',
  },

  // Navigation / Layout
  nav: {
    dashboard: 'Dashboard',
    board: 'Board',
    tasks: 'Tasks',
    projects: 'Projects',
    createProject: 'Create Project',
    projectSettings: 'Project Settings',
    toggleSidebar: 'Toggle sidebar',
    logout: 'Log out',
    appName: 'TaskManager',
  },

  // Auth
  auth: {
    signIn: 'Sign in',
    signingIn: 'Signing in...',
    signInTitle: 'Sign in to your account',
    loginId: 'Login ID',
    loginIdPlaceholder: 'Enter your login ID',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    noAccount: "Don't have an account?",
    createOne: 'Create one',
    loginError: 'Login failed. Please try again.',
    loginValidation: 'Please enter both login ID and password.',

    createAccount: 'Create account',
    creatingAccount: 'Creating account...',
    registerTitle: 'Create your account',
    displayName: 'Display Name *',
    displayNamePlaceholder: 'Your display name',
    email: 'Email *',
    emailPlaceholder: 'your@email.com',
    passwordLabel: 'Password *',
    passwordHint: 'At least 4 characters',
    confirmPassword: 'Confirm Password *',
    confirmPasswordPlaceholder: 'Re-enter your password',
    hasAccount: 'Already have an account?',
    registerError: 'Registration failed. Please try again.',
    fillRequired: 'Please fill in all required fields.',
    passwordMismatch: 'Passwords do not match.',
    passwordTooShort: 'Password must be at least 4 characters.',
  },

  // Dashboard
  dashboard: {
    title: 'Dashboard',
    loading: 'Loading dashboard...',
    noProjects: 'No projects yet',
    noProjectsDesc: 'Create your first project to get started with task management.',
    createProject: 'Create Project',
    newProject: '+ New Project',
    complete: '% complete',
  },

  // Board
  board: {
    title: 'Board',
    loading: 'Loading board...',
    createTask: '+ Create Task',
    addTask: '+ Add task',
    noProject: 'No project selected',
    noProjectDesc: 'Select a project from the sidebar to view its board.',
  },

  // Task
  task: {
    title: 'Title',
    titleRequired: 'Title is required.',
    description: 'Description',
    type: 'Type',
    status: 'Status',
    priority: 'Priority',
    assignee: 'Assignee',
    dueDate: 'Due Date',
    reporter: 'Reporter',
    created: 'Created',
    key: 'Key',

    createTitle: 'Create Task',
    createBtn: '+ Create Task',
    creating: 'Creating...',
    enterTitle: 'Enter task title',
    descPlaceholder: 'Describe the task...',
    createError: 'Failed to create task.',

    editTask: 'Edit Task',
    deleteTask: 'Delete Task',
    deleteConfirm: 'Are you sure you want to delete this task?',
    saveError: 'Failed to save task.',
    statusError: 'Failed to update status.',
    deleteError: 'Failed to delete task.',
    noDescription: 'No description provided.',

    // List
    listTitle: 'Tasks',
    listLoading: 'Loading tasks...',
    allStatuses: 'All Statuses',
    allPriorities: 'All Priorities',
    allTypes: 'All Types',
    allAssignees: 'All Assignees',
    noTasks: 'No tasks found',
    noTasksCreate: 'Create your first task to get started.',
    noTasksFilter: 'Try adjusting your filters.',

    // Detail
    taskDetail: 'Task Detail',
  },

  // Checklist
  checklist: {
    title: 'Checklist',
    add: 'Add',
    addPlaceholder: 'Add a checklist item...',
    error: 'Failed to update checklist.',
  },

  // Comments
  comment: {
    title: 'Comments',
    loading: 'Loading comments...',
    none: 'No comments yet.',
    placeholder: 'Write a comment...',
    submit: 'Comment',
    error: 'Failed to add comment.',
  },

  // Project
  project: {
    settings: 'Project Settings',
    create: 'Create Project',
    general: 'General',
    webhooks: 'Webhooks',

    projectKey: 'Project Key *',
    projectKeyPlaceholder: 'e.g., TM, PROJ',
    projectKeyHint: 'A short unique identifier for this project (cannot be changed later).',
    projectName: 'Project Name *',
    projectNamePlaceholder: 'Enter project name',
    description: 'Description',
    descriptionPlaceholder: 'Describe the project...',
    saveChanges: 'Save Changes',
    createProject: 'Create Project',

    nameRequired: 'Project name is required.',
    keyRequired: 'Project key is required.',
    loadError: 'Failed to load project.',
    saveError: 'Failed to save project.',

    // Members
    members: 'Members',
    searchUsers: 'Search users by name, ID, or email...',
    noMembers: 'No members added yet.',
    memberRole: 'Member',
    removeMember: 'Remove member',
    removeConfirm: 'Remove this member from the project?',
    addMemberError: 'Failed to add member.',
    removeMemberError: 'Failed to remove member.',
    memberAdded: '{name} has been added to the project.',
  },

  // Webhook
  webhook: {
    title: 'Webhooks',
    addWebhook: '+ Add Webhook',
    addBtn: 'Add Webhook',
    editWebhook: 'Edit Webhook',
    deleteConfirm: 'Are you sure you want to delete this webhook?',
    deleteError: 'Failed to delete webhook.',
    updateError: 'Failed to update webhook.',
    saveError: 'Failed to save webhook.',
    noWebhooks: 'No webhooks configured',
    noWebhooksDesc: 'Add a webhook to send event notifications to external services.',
    description: 'Webhooks allow external services to be notified when events happen in this project. When an event is triggered, an HTTP POST request is sent to the webhook URL.',
    active: 'Active',
    inactive: 'Inactive',

    nameLabel: 'Name *',
    namePlaceholder: 'e.g., Slack Notification',
    nameRequired: 'Webhook name is required.',
    urlLabel: 'Payload URL *',
    urlPlaceholder: 'https://example.com/webhook',
    urlHint: 'HTTP POST requests will be sent to this URL.',
    urlRequired: 'Webhook URL is required.',
    secretLabel: 'Secret',
    secretPlaceholder: 'Optional: used to sign webhook payloads',
    secretHint: 'If set, payloads will include an X-Webhook-Signature header (HMAC-SHA256).',
    eventsLabel: 'Events *',
    eventsRequired: 'At least one event must be selected.',
    createWebhook: 'Create Webhook',

    // Event labels
    TASK_CREATED: 'Task Created',
    TASK_UPDATED: 'Task Updated',
    TASK_STATUS_CHANGED: 'Task Status Changed',
    TASK_DELETED: 'Task Deleted',
    COMMENT_ADDED: 'Comment Added',
    MEMBER_ADDED: 'Member Added',
    MEMBER_REMOVED: 'Member Removed',
  },

  // Notification
  notification: {
    title: 'Notifications',
    markAllRead: 'Mark all as read',
    empty: 'No notifications',
    justNow: 'just now',
    minutesAgo: '{n}m ago',
    hoursAgo: '{n}h ago',
    daysAgo: '{n}d ago',
  },

  // Status labels
  status: {
    TODO: 'To Do',
    IN_PROGRESS: 'In Progress',
    IN_REVIEW: 'In Review',
    DONE: 'Done',
  },

  // Priority labels
  priority: {
    CRITICAL: 'Critical',
    HIGH: 'High',
    MEDIUM: 'Medium',
    LOW: 'Low',
  },

  // Task type labels
  taskType: {
    TASK: 'Task',
    BUG: 'Bug',
    FEATURE: 'Feature',
    IMPROVEMENT: 'Improvement',
  },

  // User Search
  userSearch: {
    noResults: 'No users found',
    placeholder: 'Search users by name, ID, or email...',
  },

  // Language
  language: {
    label: 'Language',
    en: 'English',
    ko: '한국어',
  },
};
