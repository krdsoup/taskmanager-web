export default {
  // Common
  common: {
    save: '저장',
    saving: '저장 중...',
    cancel: '취소',
    delete: '삭제',
    edit: '수정',
    create: '생성',
    close: '닫기',
    loading: '로딩 중...',
    confirm: '확인',
    search: '검색',
    yes: '예',
    no: '아니오',
    none: '없음',
    unassigned: '미배정',
    unknown: '알 수 없음',
    selectAll: '전체 선택',
    markdownSupported: '마크다운을 지원합니다.',
    noResults: '결과 없음',
  },

  // Navigation / Layout
  nav: {
    dashboard: '대시보드',
    board: '보드',
    tasks: '태스크',
    projects: '프로젝트',
    createProject: '프로젝트 생성',
    projectSettings: '프로젝트 설정',
    toggleSidebar: '사이드바 토글',
    logout: '로그아웃',
    appName: 'TaskManager',
  },

  // Auth
  auth: {
    signIn: '로그인',
    signingIn: '로그인 중...',
    signInTitle: '계정에 로그인',
    loginId: '로그인 ID',
    loginIdPlaceholder: '로그인 ID를 입력하세요',
    password: '비밀번호',
    passwordPlaceholder: '비밀번호를 입력하세요',
    noAccount: '계정이 없으신가요?',
    createOne: '회원가입',
    loginError: '로그인에 실패했습니다. 다시 시도해 주세요.',
    loginValidation: '로그인 ID와 비밀번호를 모두 입력해 주세요.',

    createAccount: '회원가입',
    creatingAccount: '가입 중...',
    registerTitle: '계정 만들기',
    displayName: '표시 이름 *',
    displayNamePlaceholder: '표시 이름을 입력하세요',
    email: '이메일 *',
    emailPlaceholder: 'your@email.com',
    passwordLabel: '비밀번호 *',
    passwordHint: '4자 이상',
    confirmPassword: '비밀번호 확인 *',
    confirmPasswordPlaceholder: '비밀번호를 다시 입력하세요',
    hasAccount: '이미 계정이 있으신가요?',
    registerError: '회원가입에 실패했습니다. 다시 시도해 주세요.',
    fillRequired: '필수 항목을 모두 입력해 주세요.',
    passwordMismatch: '비밀번호가 일치하지 않습니다.',
    passwordTooShort: '비밀번호는 4자 이상이어야 합니다.',
  },

  // Dashboard
  dashboard: {
    title: '대시보드',
    loading: '대시보드 로딩 중...',
    noProjects: '프로젝트가 없습니다',
    noProjectsDesc: '첫 번째 프로젝트를 만들어 태스크 관리를 시작하세요.',
    createProject: '프로젝트 생성',
    newProject: '+ 새 프로젝트',
    complete: '% 완료',
  },

  // Board
  board: {
    title: '보드',
    loading: '보드 로딩 중...',
    createTask: '+ 태스크 생성',
    addTask: '+ 태스크 추가',
    noProject: '프로젝트가 선택되지 않았습니다',
    noProjectDesc: '사이드바에서 프로젝트를 선택하여 보드를 확인하세요.',
  },

  // Task
  task: {
    title: '제목',
    titleRequired: '제목은 필수입니다.',
    description: '설명',
    type: '유형',
    status: '상태',
    priority: '우선순위',
    assignee: '담당자',
    dueDate: '마감일',
    reporter: '보고자',
    created: '생성일',
    key: '키',

    createTitle: '태스크 생성',
    createBtn: '+ 태스크 생성',
    creating: '생성 중...',
    enterTitle: '태스크 제목을 입력하세요',
    descPlaceholder: '태스크를 설명하세요...',
    createError: '태스크 생성에 실패했습니다.',

    editTask: '태스크 수정',
    deleteTask: '태스크 삭제',
    deleteConfirm: '이 태스크를 삭제하시겠습니까?',
    saveError: '태스크 저장에 실패했습니다.',
    statusError: '상태 변경에 실패했습니다.',
    deleteError: '태스크 삭제에 실패했습니다.',
    noDescription: '설명이 없습니다.',

    // List
    listTitle: '태스크',
    listLoading: '태스크 로딩 중...',
    allStatuses: '전체 상태',
    allPriorities: '전체 우선순위',
    allTypes: '전체 유형',
    allAssignees: '전체 담당자',
    noTasks: '태스크가 없습니다',
    noTasksCreate: '첫 번째 태스크를 만들어 시작하세요.',
    noTasksFilter: '필터 조건을 변경해 보세요.',

    // Detail
    taskDetail: '태스크 상세',
  },

  // Checklist
  checklist: {
    title: '체크리스트',
    add: '추가',
    addPlaceholder: '체크리스트 항목을 입력하세요...',
    error: '체크리스트 업데이트에 실패했습니다.',
  },

  // Comments
  comment: {
    title: '댓글',
    loading: '댓글 로딩 중...',
    none: '댓글이 없습니다.',
    placeholder: '댓글을 작성하세요...',
    submit: '댓글 작성',
    error: '댓글 추가에 실패했습니다.',
  },

  // Project
  project: {
    settings: '프로젝트 설정',
    create: '프로젝트 생성',
    general: '일반',
    webhooks: '웹훅',

    projectKey: '프로젝트 키 *',
    projectKeyPlaceholder: '예: TM, PROJ',
    projectKeyHint: '프로젝트의 고유 식별자입니다 (이후 변경 불가).',
    projectName: '프로젝트 이름 *',
    projectNamePlaceholder: '프로젝트 이름을 입력하세요',
    description: '설명',
    descriptionPlaceholder: '프로젝트를 설명하세요...',
    saveChanges: '변경사항 저장',
    createProject: '프로젝트 생성',

    nameRequired: '프로젝트 이름은 필수입니다.',
    keyRequired: '프로젝트 키는 필수입니다.',
    loadError: '프로젝트를 불러오지 못했습니다.',
    saveError: '프로젝트 저장에 실패했습니다.',

    // Members
    members: '멤버',
    searchUsers: '이름, ID 또는 이메일로 사용자를 검색하세요...',
    noMembers: '추가된 멤버가 없습니다.',
    memberRole: '멤버',
    removeMember: '멤버 제거',
    removeConfirm: '이 멤버를 프로젝트에서 제거하시겠습니까?',
    addMemberError: '멤버 추가에 실패했습니다.',
    removeMemberError: '멤버 제거에 실패했습니다.',
    memberAdded: '{name}님을 프로젝트에 추가했습니다.',
  },

  // Webhook
  webhook: {
    title: '웹훅',
    addWebhook: '+ 웹훅 추가',
    addBtn: '웹훅 추가',
    editWebhook: '웹훅 수정',
    deleteConfirm: '이 웹훅을 삭제하시겠습니까?',
    deleteError: '웹훅 삭제에 실패했습니다.',
    updateError: '웹훅 업데이트에 실패했습니다.',
    saveError: '웹훅 저장에 실패했습니다.',
    noWebhooks: '설정된 웹훅이 없습니다',
    noWebhooksDesc: '외부 서비스에 이벤트 알림을 보내려면 웹훅을 추가하세요.',
    description: '웹훅을 사용하면 프로젝트에서 이벤트가 발생할 때 외부 서비스에 알림을 보낼 수 있습니다. 이벤트가 발생하면 웹훅 URL로 HTTP POST 요청이 전송됩니다.',
    active: '활성',
    inactive: '비활성',

    nameLabel: '이름 *',
    namePlaceholder: '예: Slack 알림',
    nameRequired: '웹훅 이름은 필수입니다.',
    urlLabel: '페이로드 URL *',
    urlPlaceholder: 'https://example.com/webhook',
    urlHint: '이 URL로 HTTP POST 요청이 전송됩니다.',
    urlRequired: '웹훅 URL은 필수입니다.',
    secretLabel: '시크릿',
    secretPlaceholder: '선택사항: 페이로드 서명에 사용',
    secretHint: '설정 시 X-Webhook-Signature 헤더(HMAC-SHA256)가 포함됩니다.',
    eventsLabel: '이벤트 *',
    eventsRequired: '하나 이상의 이벤트를 선택해야 합니다.',
    createWebhook: '웹훅 생성',

    // Event labels
    TASK_CREATED: '태스크 생성',
    TASK_UPDATED: '태스크 수정',
    TASK_STATUS_CHANGED: '태스크 상태 변경',
    TASK_DELETED: '태스크 삭제',
    COMMENT_ADDED: '댓글 추가',
    MEMBER_ADDED: '멤버 추가',
    MEMBER_REMOVED: '멤버 제거',
  },

  // Notification
  notification: {
    title: '알림',
    markAllRead: '모두 읽음 처리',
    empty: '알림이 없습니다',
    justNow: '방금',
    minutesAgo: '{n}분 전',
    hoursAgo: '{n}시간 전',
    daysAgo: '{n}일 전',
  },

  // Status labels
  status: {
    TODO: '할 일',
    IN_PROGRESS: '진행 중',
    IN_REVIEW: '확인 중',
    DONE: '완료',
  },

  // Priority labels
  priority: {
    CRITICAL: '긴급',
    HIGH: '높음',
    MEDIUM: '보통',
    LOW: '낮음',
  },

  // Task type labels
  taskType: {
    TASK: '태스크',
    BUG: '버그',
    FEATURE: '기능',
    IMPROVEMENT: '개선',
  },

  // User Search
  userSearch: {
    noResults: '사용자를 찾을 수 없습니다',
    placeholder: '이름, ID 또는 이메일로 사용자를 검색하세요...',
  },

  // Language
  language: {
    label: '언어',
    en: 'English',
    ko: '한국어',
  },
};
