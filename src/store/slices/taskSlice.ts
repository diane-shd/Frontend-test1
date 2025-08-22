import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Task {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  labels: string[];
  assignedTo: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "todo" | "in-progress" | "review" | "done";
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
}

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [
    {
      id: "1",
      title: "Server Side Template Injection (Blind)",
      description:
        "Critical vulnerability found in user input handling. Immediate attention required.",
      categoryId: "1", // Draft
      labels: ["vulnerability", "security"],
      assignedTo: "John Doe",
      severity: "critical",
      status: "todo",
      createdAt: "2024-01-15T10:00:00Z",
      updatedAt: "2024-01-15T10:00:00Z",
      dueDate: "2024-01-20T17:00:00Z",
    },
    {
      id: "2",
      title: "PII Disclosure",
      description: "Personal information is being exposed in API responses.",
      categoryId: "1", // Draft
      labels: ["privacy", "data-leak"],
      assignedTo: "Jane Smith",
      severity: "medium",
      status: "todo",
      createdAt: "2024-01-10T09:00:00Z",
      updatedAt: "2024-01-14T16:30:00Z",
      dueDate: "2024-01-25T17:00:00Z",
    },
    {
      id: "3",
      title: "JSON Web Key Set Disclosed",
      description: "JWT keys are exposed in public endpoints.",
      categoryId: "2", // Unsolved
      labels: ["authentication", "jwt"],
      assignedTo: "Bob Johnson",
      severity: "high",
      status: "in-progress",
      createdAt: "2024-01-12T14:00:00Z",
      updatedAt: "2024-01-15T11:00:00Z",
    },
    {
      id: "4",
      title: "WordPress Database Backup File Found",
      description: "Database backup file accessible from web root.",
      categoryId: "3", // Under Review
      labels: ["wordpress", "backup"],
      assignedTo: "Alice Brown",
      severity: "medium",
      status: "review",
      createdAt: "2024-01-08T08:00:00Z",
      updatedAt: "2024-01-13T15:00:00Z",
    },
    {
      id: "5",
      title: "Phpmyadmin Information Schema Disclosure",
      description: "Database structure information is exposed.",
      categoryId: "4", // Solved
      labels: ["database", "information-disclosure"],
      assignedTo: "John Doe",
      severity: "critical",
      status: "done",
      createdAt: "2024-01-05T08:00:00Z",
      updatedAt: "2024-01-12T15:00:00Z",
    },
    {
      id: "6",
      title: ".svn/entries Found",
      description: "Version control files are accessible from web.",
      categoryId: "2", // Unsolved
      labels: ["version-control", "information-disclosure"],
      assignedTo: "Jane Smith",
      severity: "low",
      status: "in-progress",
      createdAt: "2024-01-14T10:00:00Z",
      updatedAt: "2024-01-15T09:00:00Z",
    },
    {
      id: "7",
      title: "SQL Injection in Search Function",
      description: "Search parameter vulnerable to SQL injection.",
      categoryId: "3", // Under Review
      labels: ["sql-injection", "search"],
      assignedTo: "Bob Johnson",
      severity: "high",
      status: "review",
      createdAt: "2024-01-11T11:00:00Z",
      updatedAt: "2024-01-14T14:00:00Z",
    },
    {
      id: "8",
      title: "XSS in Comment System",
      description: "Cross-site scripting vulnerability in user comments.",
      categoryId: "4", // Solved
      labels: ["xss", "comments"],
      assignedTo: "Alice Brown",
      severity: "medium",
      status: "done",
      createdAt: "2024-01-07T09:00:00Z",
      updatedAt: "2024-01-13T16:00:00Z",
    },
    {
      id: "9",
      title: "Weak Password Policy",
      description: "Password requirements are too lenient.",
      categoryId: "4", // Solved
      labels: ["password", "policy"],
      assignedTo: "John Doe",
      severity: "low",
      status: "done",
      createdAt: "2024-01-06T08:00:00Z",
      updatedAt: "2024-01-12T10:00:00Z",
    },
    {
      id: "10",
      title: "Missing Security Headers",
      description: "Important security headers are not implemented.",
      categoryId: "4", // Solved
      labels: ["headers", "security"],
      assignedTo: "Jane Smith",
      severity: "medium",
      status: "done",
      createdAt: "2024-01-04T07:00:00Z",
      updatedAt: "2024-01-11T13:00:00Z",
    },
    {
      id: "11",
      title: "Directory Traversal Vulnerability",
      description: "Path traversal allows access to restricted files.",
      categoryId: "4", // Solved
      labels: ["path-traversal", "file-access"],
      assignedTo: "Bob Johnson",
      severity: "high",
      status: "done",
      createdAt: "2024-01-03T06:00:00Z",
      updatedAt: "2024-01-10T12:00:00Z",
    },
    {
      id: "12",
      title: "CSRF Token Missing",
      description: "Forms lack CSRF protection.",
      categoryId: "4", // Solved
      labels: ["csrf", "forms"],
      assignedTo: "Alice Brown",
      severity: "medium",
      status: "done",
      createdAt: "2024-01-02T05:00:00Z",
      updatedAt: "2024-01-09T11:00:00Z",
    },
  ],
  isLoading: false,
  error: null,
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (
      state,
      action: PayloadAction<Omit<Task, "id" | "createdAt" | "updatedAt">>
    ) => {
      const newTask: Task = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.tasks.push(newTask);
    },
    updateTask: (
      state,
      action: PayloadAction<Partial<Task> & { id: string }>
    ) => {
      const index = state.tasks.findIndex(
        (task) => task.id === action.payload.id
      );
      if (index !== -1) {
        state.tasks[index] = {
          ...state.tasks[index],
          ...action.payload,
          updatedAt: new Date().toISOString(),
        };
      }
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    moveTask: (
      state,
      action: PayloadAction<{ taskId: string; newCategoryId: string }>
    ) => {
      const { taskId, newCategoryId } = action.payload;
      const task = state.tasks.find((t) => t.id === taskId);
      if (task) {
        task.categoryId = newCategoryId;
        task.updatedAt = new Date().toISOString();
      }
    },
    addLabelToTask: (
      state,
      action: PayloadAction<{ taskId: string; label: string }>
    ) => {
      const { taskId, label } = action.payload;
      const task = state.tasks.find((t) => t.id === taskId);
      if (task && !task.labels.includes(label)) {
        task.labels.push(label);
        task.updatedAt = new Date().toISOString();
      }
    },
    removeLabelFromTask: (
      state,
      action: PayloadAction<{ taskId: string; label: string }>
    ) => {
      const { taskId, label } = action.payload;
      const task = state.tasks.find((t) => t.id === taskId);
      if (task) {
        task.labels = task.labels.filter((l) => l !== label);
        task.updatedAt = new Date().toISOString();
      }
    },
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  moveTask,
  addLabelToTask,
  removeLabelFromTask,
  setTasks,
  setLoading,
  setError,
} = taskSlice.actions;

export default taskSlice.reducer;
