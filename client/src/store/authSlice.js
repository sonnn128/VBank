import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authService } from "../services/authService";

// Async thunks
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      console.log("🔐 Starting login process for:", credentials.username);
      const response = await authService.login(credentials);
      console.log("📡 Backend login response:", response);

      if (response.data.code === 200) {
        const { token: newToken } = response.data.result;
        console.log("🎫 Token received:", newToken);
        
        // Set token to localStorage first so it can be used in subsequent requests
        localStorage.setItem("token", newToken);
        
        const userResponse = await authService.getUserByUsername(
          credentials.username
        );
        console.log("👤 User info response:", userResponse);
        
        const userData = userResponse.data.result;
        console.log("💾 Storing user data:", userData);
        
        localStorage.setItem("currentUser", JSON.stringify(userData));

        console.log("✅ Login successful, returning data");
        return { user: userData, token: newToken };
      } else {
        console.log("❌ Login failed with code:", response.data.code);
        return rejectWithValue(response.data.message || "Đăng nhập thất bại!");
      }
    } catch (error) {
      console.error("💥 Login error:", error);
      return rejectWithValue("Đăng nhập thất bại");
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      console.log("Attempting registration with backend:", userData.username);

      // Call backend API
      const response = await authService.register(userData);
      console.log("Backend registration response:", response.data);

      if (response.data.code === 201) {
        return response.data.result;
      } else {
        return rejectWithValue(response.data.message || "Đăng ký thất bại!");
      }
    } catch (error) {
      console.error("Register error:", error);
      return rejectWithValue("Đăng ký thất bại");
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (token, { rejectWithValue }) => {
    try {
      if (token) {
        await authService.logout(token);
      }
    } catch (error) {
      console.error("Logout error:", error);
      return rejectWithValue("Logout failed");
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("currentUser");
    }
  }
);

export const loadUserFromStorage = createAsyncThunk(
  "auth/loadUserFromStorage",
  async (_, { rejectWithValue, getState }) => {
    try {
      console.log("🔄 loadUserFromStorage: Starting...");
      
      // Check if we're already authenticated to avoid unnecessary loading
      const currentState = getState();
      if (currentState.auth.isAuthenticated) {
        console.log("✅ loadUserFromStorage: Already authenticated, skipping load");
        return null;
      }
      
      const token = localStorage.getItem("token");
      const currentUser = localStorage.getItem("currentUser");
      
      console.log("🔑 loadUserFromStorage: Token from storage:", token ? "exists" : "not found");
      console.log("👤 loadUserFromStorage: User from storage:", currentUser ? "exists" : "not found");

      if (token && currentUser) {
        const userData = JSON.parse(currentUser);
        console.log("✅ loadUserFromStorage: User loaded from storage:", userData);
        return { user: userData, token };
      }

      console.log("❌ loadUserFromStorage: No user data in storage");
      return null;
    } catch (error) {
      console.error("💥 loadUserFromStorage: Error loading user from storage:", error);
      return rejectWithValue("Failed to load user");
    }
  }
);

// Initial state - only call once
let initialState;
try {
  const token = localStorage.getItem("token");
  const currentUser = localStorage.getItem("currentUser");
  
  console.log("🏁 Initializing auth state...");
  console.log("🔑 Initial token:", token ? "exists" : "not found");
  console.log("👤 Initial user:", currentUser ? "exists" : "not found");
  
  // Parse user data safely
  let userData = null;
  if (currentUser) {
    try {
      userData = JSON.parse(currentUser);
    } catch (error) {
      console.error("💥 Error parsing user data from localStorage:", error);
      localStorage.removeItem("currentUser");
    }
  }
  
  initialState = {
    user: userData,
    token: token,
    loading: false,
    error: null,
    isAuthenticated: !!(token && userData),
  };
  
  console.log("🏁 Initial state created:", initialState);
} catch (error) {
  console.error("💥 Error initializing auth state:", error);
  initialState = {
    user: null,
    token: null,
    loading: false,
    error: null,
    isAuthenticated: false,
  };
}

// Auth slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    clearAuth: (state) => {
      console.log("🧹 Clearing auth state");
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("token");
      localStorage.removeItem("currentUser");
    },
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        console.log("🎉 Login fulfilled, setting state:", action.payload);
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
        console.log("✅ Auth state updated - isAuthenticated:", state.isAuthenticated);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })

      // Register cases
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Logout cases
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        // Still logout even if API call fails
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      })

      // Load user from storage cases
      .addCase(loadUserFromStorage.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadUserFromStorage.fulfilled, (state, action) => {
        console.log("🔄 Load user from storage fulfilled:", action.payload);
        state.loading = false;
        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isAuthenticated = true;
          console.log("✅ User loaded from storage - isAuthenticated:", state.isAuthenticated);
        } else if (!state.isAuthenticated) {
          // Only update if we're not already authenticated
          state.isAuthenticated = false;
          console.log("❌ No user in storage - isAuthenticated:", state.isAuthenticated);
        } else {
          console.log("✅ Already authenticated, keeping current state");
        }
      })
      .addCase(loadUserFromStorage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      });
  },
});

export const { clearError, setLoading, clearAuth } = authSlice.actions;
export default authSlice.reducer;
