import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ViewMode = "board" | "list";

interface UiState {
  viewMode: ViewMode;
  searchQuery: string;
  selectedLabels: string[];
  selectedSeverity: string[];
  selectedStatus: string[];
  selectedAssignedTo: string[];
  selectedPentest: string[];
  selectedTarget: string[];
  sortBy: string;
  sortOrder: "asc" | "desc";
  showFilters: boolean;
}

const initialState: UiState = {
  viewMode: "board",
  searchQuery: "",
  selectedLabels: [],
  selectedSeverity: [],
  selectedStatus: [],
  selectedAssignedTo: [],
  selectedPentest: [],
  selectedTarget: [],
  sortBy: "",
  sortOrder: "desc",
  showFilters: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setViewMode: (state, action: PayloadAction<ViewMode>) => {
      state.viewMode = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedLabels: (state, action: PayloadAction<string[]>) => {
      state.selectedLabels = action.payload;
    },
    setSelectedSeverity: (state, action: PayloadAction<string[]>) => {
      state.selectedSeverity = action.payload;
    },
    setSelectedStatus: (state, action: PayloadAction<string[]>) => {
      state.selectedStatus = action.payload;
    },
    setSelectedAssignedTo: (state, action: PayloadAction<string[]>) => {
      state.selectedAssignedTo = action.payload;
    },
    setSelectedPentest: (state, action: PayloadAction<string[]>) => {
      state.selectedPentest = action.payload;
    },
    setSelectedTarget: (state, action: PayloadAction<string[]>) => {
      state.selectedTarget = action.payload;
    },
    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action: PayloadAction<"asc" | "desc">) => {
      state.sortOrder = action.payload;
    },
    toggleFilters: (state) => {
      state.showFilters = !state.showFilters;
    },
    clearFilters: (state) => {
      state.selectedLabels = [];
      state.selectedSeverity = [];
      state.selectedStatus = [];
      state.selectedAssignedTo = [];
      state.selectedPentest = [];
      state.selectedTarget = [];
      state.sortBy = "";
    },
    clearSearch: (state) => {
      state.searchQuery = "";
    },
  },
});

export const {
  setViewMode,
  setSearchQuery,
  setSelectedLabels,
  setSelectedSeverity,
  setSelectedStatus,
  setSelectedAssignedTo,
  setSelectedPentest,
  setSelectedTarget,
  setSortBy,
  setSortOrder,
  toggleFilters,
  clearFilters,
  clearSearch,
} = uiSlice.actions;

export default uiSlice.reducer;
