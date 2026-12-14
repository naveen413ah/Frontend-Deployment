import { describe, expect, it } from 'vitest';
import { filterTasks, getTaskCounts, initialTasks } from './taskUtils.js';

describe('filterTasks', () => {
  it('filters tasks by status', () => {
    expect(filterTasks(initialTasks, '', 'Completed')).toHaveLength(1);
  });

  it('searches task titles without case sensitivity', () => {
    expect(filterTasks(initialTasks, 'KICKOFF', 'All')[0].id).toBe(1);
  });
});

describe('getTaskCounts', () => {
  it('returns counts for each task status', () => {
    expect(getTaskCounts(initialTasks)).toEqual({
      total: 4, completed: 1, inProgress: 1, pending: 2
    });
  });
});