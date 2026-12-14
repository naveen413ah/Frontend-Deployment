import { useMemo, useState } from 'react';
import {
  AppBar, Avatar, Box, Button, Card, CardContent, Chip, Container, Dialog,
  DialogActions, DialogContent, DialogTitle, Divider, FormControl, Grid,
  IconButton, InputAdornment, InputLabel, MenuItem, Select, Stack, TextField,
  Toolbar, Typography
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import PendingActionsRoundedIcon from '@mui/icons-material/PendingActionsRounded';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { filterTasks, getTaskCounts, initialTasks } from './taskUtils.js';

const STORAGE_KEY = 'taskflow.tasks.v1';
const statuses = ['Pending', 'In Progress', 'Completed'];
const blankTask = { title: '', description: '', status: 'Pending', priority: 'Medium', dueDate: '' };

function readTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialTasks;
  } catch {
    return initialTasks;
  }
}

function StatCard({ label, value, icon, color }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography color="text.secondary" variant="body2">{label}</Typography>
            <Typography variant="h4" fontWeight={750} sx={{ mt: 1 }}>{value}</Typography>
          </Box>
          <Avatar sx={{ bgcolor: `${color}18`, color, width: 48, height: 48 }}>{icon}</Avatar>
        </Stack>
      </CardContent>
    </Card>
  );
}

function TaskRow({ task, onEdit, onDelete, onStatusChange }) {
  const statusColor = task.status === 'Completed' ? 'success' : task.status === 'In Progress' ? 'info' : 'warning';
  const priorityColor = task.priority === 'High' ? 'error' : task.priority === 'Medium' ? 'warning' : 'default';
  return (
    <Card variant="outlined" sx={{ boxShadow: 'none' }}>
      <CardContent>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography fontWeight={700}>{task.title}</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: .5 }}>{task.description || 'No description'}</Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1.5 }} flexWrap="wrap" useFlexGap>
              <Chip size="small" label={task.priority} color={priorityColor} variant="outlined" />
              {task.dueDate && <Chip size="small" label={`Due ${task.dueDate}`} variant="outlined" />}
            </Stack>
          </Box>
          <FormControl size="small" sx={{ minWidth: 145 }}>
            <InputLabel>Status</InputLabel>
            <Select label="Status" value={task.status} onChange={(event) => onStatusChange(task.id, event.target.value)}>
              {statuses.map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
            </Select>
          </FormControl>
          <Chip size="small" color={statusColor} label={task.status} sx={{ display: { xs: 'none', md: 'inline-flex' } }} />
          <Stack direction="row">
            <IconButton aria-label={`Edit ${task.title}`} onClick={() => onEdit(task)}><EditOutlinedIcon /></IconButton>
            <IconButton aria-label={`Delete ${task.title}`} color="error" onClick={() => onDelete(task.id)}><DeleteOutlineRoundedIcon /></IconButton>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(readTasks);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(blankTask);
  const [error, setError] = useState('');

  const counts = useMemo(() => getTaskCounts(tasks), [tasks]);
  const visibleTasks = useMemo(() => filterTasks(tasks, query, statusFilter), [tasks, query, statusFilter]);

  function persist(nextTasks) {
    setTasks(nextTasks);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
  }

  function openCreate() {
    setEditingId(null);
    setForm(blankTask);
    setError('');
    setDialogOpen(true);
  }

  function openEdit(task) {
    setEditingId(task.id);
    setForm({ title: task.title, description: task.description, status: task.status, priority: task.priority, dueDate: task.dueDate });
    setError('');
    setDialogOpen(true);
  }

  function saveTask() {
    if (!form.title.trim()) {
      setError('Please enter a task title.');
      return;
    }
    const next = editingId
      ? tasks.map((task) => task.id === editingId ? { ...task, ...form, title: form.title.trim() } : task)
      : [{ ...form, title: form.title.trim(), id: Date.now() }, ...tasks];
    persist(next);
    setDialogOpen(false);
  }

  function updateStatus(id, status) {
    persist(tasks.map((task) => task.id === id ? { ...task, status } : task));
  }

  function deleteTask(id) {
    persist(tasks.filter((task) => task.id !== id));
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto' }}>
          <Avatar sx={{ bgcolor: 'primary.main', mr: 1.5, width: 34, height: 34 }}><TaskAltRoundedIcon fontSize="small" /></Avatar>
          <Typography variant="h6" fontWeight={800} color="text.primary">TaskFlow</Typography>
          <Box sx={{ flex: 1 }} />
          <Chip label="Demo workspace" variant="outlined" />
          <Avatar sx={{ ml: 2, bgcolor: 'secondary.main' }}>N</Avatar>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2} sx={{ mb: 3 }}>
          <Box>
            <Typography variant="h4" fontWeight={800}>My tasks</Typography>
            <Typography color="text.secondary" sx={{ mt: .5 }}>Plan your work and keep your team moving.</Typography>
          </Box>
          <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={openCreate}>New task</Button>
        </Stack>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}><StatCard label="Total tasks" value={counts.total} icon={<TaskAltRoundedIcon />} color="#4f46e5" /></Grid>
          <Grid item xs={12} sm={6} md={3}><StatCard label="In progress" value={counts.inProgress} icon={<AutorenewRoundedIcon />} color="#0284c7" /></Grid>
          <Grid item xs={12} sm={6} md={3}><StatCard label="Pending" value={counts.pending} icon={<PendingActionsRoundedIcon />} color="#b45309" /></Grid>
          <Grid item xs={12} sm={6} md={3}><StatCard label="Completed" value={counts.completed} icon={<TaskAltRoundedIcon />} color="#15803d" /></Grid>
        </Grid>

        <Card>
          <CardContent>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }} sx={{ mb: 2 }}>
              <TextField
                fullWidth size="small" placeholder="Search tasks..." value={query}
                onChange={(event) => setQuery(event.target.value)}
                inputProps={{ 'aria-label': 'Search tasks' }}
                InputProps={{ startAdornment: <InputAdornment position="start"><SearchRoundedIcon /></InputAdornment> }}
              />
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel>Filter status</InputLabel>
                <Select label="Filter status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  {['All', ...statuses].map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
                </Select>
              </FormControl>
            </Stack>
            <Divider sx={{ mb: 2 }} />
            {visibleTasks.length ? (
              <Stack spacing={1.5}>
                {visibleTasks.map((task) => <TaskRow key={task.id} task={task} onEdit={openEdit} onDelete={deleteTask} onStatusChange={updateStatus} />)}
              </Stack>
            ) : (
              <Box sx={{ py: 6, textAlign: 'center' }}>
                <Typography fontWeight={700}>No tasks found</Typography>
                <Typography color="text.secondary" variant="body2">Try changing your search or create a new task.</Typography>
              </Box>
            )}
          </CardContent>
        </Card>
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 2, textAlign: 'center' }}>
          Learning project · Tasks are stored in this browser only
        </Typography>
      </Container>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editingId ? 'Edit task' : 'Create a task'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField autoFocus label="Task title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} error={Boolean(error)} helperText={error} required />
            <TextField label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} multiline minRows={2} />
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth><InputLabel>Status</InputLabel><Select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{statuses.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}</Select></FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth><InputLabel>Priority</InputLabel><Select label="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>{['Low', 'Medium', 'High'].map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}</Select></FormControl>
              </Grid>
            </Grid>
            <TextField label="Due date" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} InputLabelProps={{ shrink: true }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setDialogOpen(false)} color="inherit">Cancel</Button>
          <Button onClick={saveTask} variant="contained">{editingId ? 'Save changes' : 'Create task'}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}