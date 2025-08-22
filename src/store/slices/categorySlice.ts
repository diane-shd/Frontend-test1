import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Category {
  id: string;
  name: string;
  color: string;
  order: number;
}

interface CategoryState {
  categories: Category[];
  isLoading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  categories: [
    {
      id: "1",
      name: "Draft",
      color: "#6B7280",
      order: 0,
    },
    {
      id: "2",
      name: "Unsolved",
      color: "#3B82F6",
      order: 1,
    },
    {
      id: "3",
      name: "Under Review",
      color: "#F59E0B",
      order: 2,
    },
    {
      id: "4",
      name: "Solved",
      color: "#10B981",
      order: 3,
    },
    {
      id: "5",
      name: "Need",
      color: "#EF4444",
      order: 4,
    },
  ],
  isLoading: false,
  error: null,
};

const categorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    addCategory: (
      state,
      action: PayloadAction<Omit<Category, "id" | "order">>
    ) => {
      const newCategory: Category = {
        ...action.payload,
        id: Date.now().toString(),
        order: state.categories.length,
      };
      state.categories.push(newCategory);
    },
    updateCategory: (
      state,
      action: PayloadAction<Partial<Category> & { id: string }>
    ) => {
      const index = state.categories.findIndex(
        (category) => category.id === action.payload.id
      );
      if (index !== -1) {
        state.categories[index] = {
          ...state.categories[index],
          ...action.payload,
        };
      }
    },
    deleteCategory: (state, action: PayloadAction<string>) => {
      state.categories = state.categories.filter(
        (category) => category.id !== action.payload
      );
    },
    reorderCategories: (
      state,
      action: PayloadAction<{ sourceIndex: number; destinationIndex: number }>
    ) => {
      const { sourceIndex, destinationIndex } = action.payload;
      const [removed] = state.categories.splice(sourceIndex, 1);
      state.categories.splice(destinationIndex, 0, removed);

      // Update order property
      state.categories.forEach((category, index) => {
        category.order = index;
      });
    },
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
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
  addCategory,
  updateCategory,
  deleteCategory,
  reorderCategories,
  setCategories,
  setLoading,
  setError,
} = categorySlice.actions;

export default categorySlice.reducer;
