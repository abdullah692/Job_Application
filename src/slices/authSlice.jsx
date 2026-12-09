import { createSlice, createAsyncThunk, createAction } from '@reduxjs/toolkit'
import axios from 'axios'
import axiosInstance from '../api/axiosInstance';
import { FaS } from 'react-icons/fa6';

const initialState = {
  token: '',
  user: {},
  isAuthorized: false,
  loading: true,
  checkingAuth: true
}



export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/api/users/current");
      console.log("current User", response);

      return response.data;
    } catch (error) {
      console.log("error.response", error.response);

      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      console.log("credentials", credentials);

      const response = await axiosInstance.post(
        "/api/users/login"
        , credentials,
        // {
        //   withCredentials: true,  // If needed for cookies or session management
        // }
      )
      console.log('Api Resaaaaaaaaaxxxxxxx', response)
      return response?.data
    } catch (error) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data.message); // Pass error message
      }
      return rejectWithValue(error.message); // Handle other errors (e.g., network)
    }

  }
);




export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (credentials, { rejectWithValue }) => {
    try {
      console.log("credentials", credentials);
      debugger

      const response = await axiosInstance.post(
        "/api/users/registerUser"
        , credentials,)
      console.log('Api Resaaaaaaaaaxxxxxxx', response)
      return response?.data
    } catch (error) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data.message); // Pass error message
      }
      return rejectWithValue(error.message); // Handle other errors (e.g., network)
    }

  }
);


export const getAllJobs = createAsyncThunk(
  'auth/getAllJobs',
  async (_, { rejectWithValue }) => {
    try {
      debugger
      const response = await axiosInstance.get(
        "/api/getAllJobs")
      console.log('Api Resaaaaaaaaaxxxxxxx', response)
      return response?.data
    } catch (error) {
      if (error.response && error.response.data)
        return rejectWithValue(error.message); // Handle other errors (e.g., network)
    }

  }
);


//--------------Get Job Seekers Resume ----------------------------------------------------------

export const getJobSeekerResumes = createAsyncThunk(
  'auth/getJobSeekerResumes',
  async (_, { rejectWithValue }) => {
    try {
      debugger
      const response = await axiosInstance.get(
        "/api/employer/jobSeekerResumes")
      console.log('Api Resaaaaaaaaaxxxxxxx', response)
      return response?.data
    } catch (error) {
      if (error.response && error.response.data)
        return rejectWithValue(error.message); // Handle other errors (e.g., network)
    }

  }
);



export const getAppliedApplications = createAsyncThunk(
  'auth/getAppliedApplications',
  async (_, { rejectWithValue }) => {
    try {
      debugger
      const response = await axiosInstance.get(
        "/api/applicant/getall")
      console.log('Api Resaaaaaaaaaxxxxxxx', response)
      return response?.data
    } catch (error) {
      if (error.response && error.response.data)
        return rejectWithValue(error.message); // Handle other errors (e.g., network)
    }

  }
);


//Delete Job Seeker Application By Employer
export const deleteJobSeekerByEmployer = createAsyncThunk(
  'auth/deleteJobSeekerByEmployer',
  async (id, { rejectWithValue }) => {
    try {
      debugger
      const response = await axiosInstance.delete(
        `/api/deleteJobSeekerByEmployer/${id}`);
      return response?.data
    } catch (error) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data.message); // Pass error message
      }
      return rejectWithValue(error.message) // Handle other errors (e.g., network)
    }

  }
);

//Delete Applied Application By Job Seeker

export const deleteJobSeekerApplication = createAsyncThunk(
  'auth/deleteJobSeekerApplication',
  async (id, { rejectWithValue }) => {
    try {
      debugger
      const response = await axiosInstance.delete(
        `/api/deleteJobSeeker/${id}`);
      return response?.data
    } catch (error) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data.message); // Pass error message
      }
      return rejectWithValue(error.message) // Handle other errors (e.g., network)
    }

  }
);






export const getEmployerJobs = createAsyncThunk(
  'auth/getJobs',
  async (_, { rejectWithValue }) => {
    try {
      debugger
      const response = await axiosInstance.get(
        "/api/getJobs")
      console.log('Api Resaaaaaaaaaxxxxxxx', response)
      return response?.data
    } catch (error) {
      debugger
      // Backend returned an error (400, 401, 403, 404, 500)
      if (error.response) {
        console.log("error message", error.response);

        return rejectWithValue(error.response.data.message);
      }

      // Request was sent but no response (server down, internet issue)
      if (error.request) {
        return rejectWithValue(
          "Unable to connect to the server. Please check your internet connection."
        );
      }

      // Something else happened
      return rejectWithValue(
        error.message || "Something went wrong."
      );

    }
  }
);


export const getJobById = createAsyncThunk(
  'auth/getJobById',
  async (id, { rejectWithValue }) => {
    try {
      debugger
      console.log("idslice", id);

      const response = await axiosInstance.get(
        `/api/getJob/${id}`)
      console.log('Api Resaaaaaaaaaxxxxxxx', response)
      return response?.data
    } catch (error) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data.message); // Pass error message
      }
      return rejectWithValue(error.message) // Handle other errors (e.g., network)
    }

  }
);



export const postJob = createAsyncThunk(
  'auth/postJob',
  async (jobData, { rejectWithValue }) => {
    try {
      debugger
      const response = await axiosInstance.post("/api/postJob", jobData);
      return response?.data;
    } catch (error) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data.message);
      }
      return rejectWithValue(error.message);
    }
  }
);



//----------Update Job--------------------------------------------------------

export const updateJobByJobId = createAsyncThunk(
  'auth/updateJobByJobId',
  async ({ id, updateFields }, { rejectWithValue }) => {
    try {
      ;

      const response = await axiosInstance.patch(
        `/api/updateJob/${id}`, updateFields);
      return response?.data
    } catch (error) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data.message); // Pass error message
      }
      return rejectWithValue(error.message) // Handle other errors (e.g., network)
    }

  }
);


//--------------------------Update Job Status-----------------------------------------------

export const updateJobStatus = createAsyncThunk(
  'auth/updateJobStatus',
  async ({id, applicationStatus} , { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `/api/applicationStatusUpdated/${id}`, {applicationStatus});
      return response?.data
    } catch (error) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data.message); // Pass error message
      }
      return rejectWithValue(error.message) // Handle other errors (e.g., network)
    }

  }
);



export const deleteJobByJobId = createAsyncThunk(
  'auth/deleteJobByJobId',
  async ({ id }, { rejectWithValue }) => {
    try {

      const response = await axiosInstance.delete(
        `/api/deleteJob/${id}`);
      return response?.data
    } catch (error) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data.message); // Pass error message
      }
      return rejectWithValue(error.message) // Handle other errors (e.g., network)
    }

  }
);



export const postApplication = createAsyncThunk(
  "auth/postApplication",
  async (data, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      debugger
      console.log("data", data);

      //      Object.keys(data.values).forEach((key) => {
      //   formData.append(key, data.values[key]); // ✅ correct
      // });
      Object.keys(data).forEach((key) => {
        if (key === "file") {
          formData.append("resume", data.file); // 👈 backend-friendly name
        } else {
          formData.append(key, data[key]);
        }
      });

      console.log("formData", formData);

      const res = await axiosInstance.post("/api/application", formData);

      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || err.message
      );
    }
  }
);




const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthorized = true;
      state.user = action.payload;
    },
    logout: (state) => {
      debugger
      state.token = "";
      state.isAuthorized = false;
      state.user = null;
    },
    checkUser: (state, action) => {
      state.isAuthorized = action.payload.isAuthorized;
      state.user = action.payload.user;
    },
    setAuthFinished: (state) => {
      debugger
      state.checkingAuth = false;
      state.isAuthorized = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        debugger
        state.isAuthorized = true;
        state.user = action.payload;
        state.loading = false
        state.token = action.payload.token
        localStorage.setItem("token", action.payload.token);
        // Set the user data after successful loginz
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false
      })
      .addCase(getCurrentUser.pending, (state) => {
        state.checkingAuth = true;
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        console.log("action.payload.user;", action.payload);

        state.isAuthorized = true;
        state.user = action.payload.user;
        state.checkingAuth = false
      })
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.isAuthorized = false;
        state.error = action.payload || 'Error fetching user.';
        state.user = null
        state.checkingAuth = false
      });
  },

})


export const { logout } = authSlice.actions;
export default authSlice.reducer;
