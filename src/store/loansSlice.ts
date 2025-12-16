import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Loan, LoanStats, LoanStatus, CreateLoanPayload } from '../types/Loan';
import { getLoans, getLoanStats, createLoan } from '../services/api';

interface LoansState {
  loans: Loan[];
  filteredLoans: Loan[];
  stats: LoanStats | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: LoanStatus | 'All';
  isUploading: boolean;
  uploadProgress: number;
}

const initialState: LoansState = {
  loans: [],
  filteredLoans: [],
  stats: null,
  loading: false,
  error: null,
  searchQuery: '',
  statusFilter: 'All',
  isUploading: false,
  uploadProgress: 0
};

// Async thunks
export const fetchLoans = createAsyncThunk(
  'loans/fetchLoans',
  async (searchQuery: string = '') => {
    const loans = await getLoans(searchQuery);
    return loans;
  }
);

export const fetchStats = createAsyncThunk(
  'loans/fetchStats',
  async () => {
    const stats = await getLoanStats();
    return stats;
  }
);

export const submitLoan = createAsyncThunk(
  'loans/submitLoan',
  async (payload: CreateLoanPayload, { rejectWithValue }) => {
    try {
      const newLoan = await createLoan(payload);
      return newLoan;
    } catch (error) {
      return rejectWithValue('Upload cancelled');
    }
  }
);

const loansSlice = createSlice({
  name: 'loans',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setStatusFilter: (state, action: PayloadAction<LoanStatus | 'All'>) => {
      state.statusFilter = action.payload;
      
      // Client-side filtering
      if (action.payload === 'All') {
        state.filteredLoans = state.loans;
      } else {
        state.filteredLoans = state.loans.filter(loan => loan.status === action.payload);
      }
    },
    setUploadProgress: (state, action: PayloadAction<number>) => {
      state.uploadProgress = action.payload;
    },
    resetUpload: (state) => {
      state.isUploading = false;
      state.uploadProgress = 0;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch loans
      .addCase(fetchLoans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLoans.fulfilled, (state, action) => {
        state.loading = false;
        state.loans = action.payload;
        state.filteredLoans = action.payload;
        
        // Apply status filter if active
        if (state.statusFilter !== 'All') {
          state.filteredLoans = action.payload.filter(loan => loan.status === state.statusFilter);
        }
      })
      .addCase(fetchLoans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch loans';
      })
      
      // Fetch stats
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      
      // Submit loan
      .addCase(submitLoan.pending, (state) => {
        state.isUploading = true;
        state.uploadProgress = 0;
      })
      .addCase(submitLoan.fulfilled, (state, action) => {
        state.isUploading = false;
        state.uploadProgress = 100;
        state.loans.unshift(action.payload);
        state.filteredLoans.unshift(action.payload);
      })
      .addCase(submitLoan.rejected, (state) => {
        state.isUploading = false;
        state.uploadProgress = 0;
      });
  }
});

export const { setSearchQuery, setStatusFilter, setUploadProgress, resetUpload } = loansSlice.actions;
export default loansSlice.reducer;
