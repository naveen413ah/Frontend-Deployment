export const initialTasks = [
  { id: 1, title: 'Prepare project kickoff', description: 'Create the agenda and share it with the team.', status: 'In Progress', priority: 'High', dueDate: '2026-12-18' },
  { id: 2, title: 'Review dashboard design', description: 'Check responsive layouts and accessibility.', status: 'Pending', priority: 'Medium', dueDate: '2026-12-20' },
  { id: 3, title: 'Set up CI workflow', description: 'Run tests and production build on every pull request.', status: 'Completed', priority: 'High', dueDate: '2026-12-12' },
  { id: 4, title: 'Write release notes', description: 'Summarize changes for the first release.', status: 'Pending', priority: 'Low', dueDate: '2026-12-23' }
];

export function filterTasks(tasks, query, status) {
  const normalizedQuery = query.trim().toLowerCase();
  return tasks.filter((task) => {
    const matchesQuery =
      task.title.toLowerCase().includes(normalizedQuery) ||
      task.description.toLowerCase().includes(normalizedQuery);
    const matchesStatus = status === 'All' || task.status === status;
    return matchesQuery && matchesStatus;
  });
}

export function getTaskCounts(tasks) {
  return {
    total: tasks.length,
    completed: tasks.filter((task) => task.status === 'Completed').length,
    inProgress: tasks.filter((task) => task.status === 'In Progress').length,
    pending: tasks.filter((task) => task.status === 'Pending').length
  };
}