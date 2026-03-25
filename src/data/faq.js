export const faqData = [
  {
    id: 1,
    question: 'Git Worktree 是什么？',
    answer: 'Git Worktree 是 Git 的一个功能，允许你在同一个仓库中同时维护多个工作树。每个 worktree 可以在不同的分支上工作，非常适合需要并行开发多个功能的项目。相比传统的 stash/checkout 方式，worktree 提供了更高效的开发体验。',
    category: 'general'
  },
  {
    id: 2,
    question: '如何创建一个新的 Worktree？',
    answer: '使用命令 `git worktree add <路径> <分支名>` 创建一个新的 worktree。例如：`git worktree add ../feature-branch feature/new-feature`。这会在指定路径创建一个新的工作目录，并自动检出你指定的分支。',
    category: 'createWorktree'
  },
  {
    id: 3,
    question: '删除 Worktree 的正确方式是什么？',
    answer: '先进入要删除的 worktree 目录外，然后执行 `git worktree remove <路径>`。例如：`git worktree remove ../feature-branch`。这会安全地移除 worktree 及其关联的分支信息。不要直接删除文件夹。',
    category: 'removeWorktree'
  },
  {
    id: 4,
    question: '多个 Worktree 之间会相互干扰吗？',
    answer: '不会。每个 worktree 都有自己独立的工作目录和文件系统，但共享同一个 Git 数据库（.git）。这意味着你可以在不同的 worktree 中同时处理不同的功能，互不影响。需要注意的是，同一个 worktree 在一个时间只能检出一个分支。',
    category: 'general'
  },
  {
    id: 5,
    question: '如何列出所有现有的 Worktree？',
    answer: '使用命令 `git worktree list` 查看所有 worktree。输出会显示每个 worktree 的路径、分支、以及提交哈希。这对于管理多个开发分支很有帮助。',
    category: 'general'
  },
  {
    id: 6,
    question: 'Worktree 中的提交和分支管理有什么区别吗？',
    answer: '没有区别。Worktree 中的 Git 操作（commit、push、pull 等）与常规工作目录完全相同。每个 worktree 都能独立进行版本控制操作，所有提交都会被记录到同一个 Git 数据库中。',
    category: 'advanced'
  },
  {
    id: 7,
    question: '如何在浅色主题和深色主题之间切换？',
    answer: '项目默认提供浅色和深色两种主题。你可以通过项目的主题切换器在 Navbar 中进行切换，或者手动修改 `data-theme` 属性。系统会自动应用相应的颜色和样式配置。',
    category: 'theme'
  },
  {
    id: 8,
    question: 'Worktree 可以用于生产环境吗？',
    answer: '可以，git worktree 是 Git 的内置功能，完全稳定可靠。许多大型项目和专业团队都在使用它进行并行开发。只需确保正确的工作流程和分支管理策略。',
    category: 'advanced'
  }
];

export const faqCategories = [
  { id: 'all', label: '全部' },
  { id: 'general', label: '基础知识' },
  { id: 'createWorktree', label: '创建与管理' },
  { id: 'removeWorktree', label: '删除与清理' },
  { id: 'theme', label: '主题设置' },
  { id: 'advanced', label: '进阶' }
];
