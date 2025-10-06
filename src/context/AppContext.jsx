import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
// import { useUser, useAuth } from "@clerk/clerk-react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";

// Create a custom axios instance with interceptor
const useAxios = (getToken) => {
  const instance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:3000', // fallback URL
  });

  // Attach Clerk token automatically
  instance.interceptors.request.use(async (config) => {
    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return instance;
};

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [shows, setShows] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [favoriteMovies, setFavoriteMovies] = useState([]);

  // Helper function to get the correct image URL
  const getImageUrl = (posterPath) => {
    if (!posterPath) return '';
    // If it's already a full URL, return as is
    if (posterPath.startsWith('http')) {
      return posterPath;
    }
    // Otherwise, construct the URL (fallback for any remaining TMDB-style paths)
    return `https://image.tmdb.org/t/p/original${posterPath}`;
  };

  const image_base_url = 'https://image.tmdb.org/t/p/original'; // Keep for backward compatibility

  // const { user } = useUser();
  // const { getToken } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // create axios instance with token support
  // const api = useAxios(getToken);
  const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:3000',
  });

  // ===== API Calls =====
  const fetchIsAdmin = async () => {
    try {
      const { data } = await api.get("/api/admin/is-admin");
      setIsAdmin(data.isAdmin);

      if (!data.isAdmin && location.pathname.startsWith("/admin")) {
        navigate("/");
        toast.error("You are not authorized to access admin dashboard");
      }
    } catch (error) {
      console.error("fetchIsAdmin error:", error);
      toast.error("Failed to verify admin status");
    }
  };

  const fetchShows = async () => {
    try {
      const { data } = await api.get("/api/show/all"); // token auto-attached
      if (data.success) {
        setShows(data.shows);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("fetchShows error:", error);
      // Use dummy data if API fails
      setShows([]);
    }
  };

  const fetchFavoriteMovies = async () => {
    try {
      const { data } = await api.get("/api/user/favorites");
      if (data.success) {
        setFavoriteMovies(data.movies);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("fetchFavoriteMovies error:", error);
      setFavoriteMovies([]);
    }
  };

  const fetchNowPlaying = async () => {
    try {
      const { data } = await api.get("/api/show/now-playing");
      if (data.success) {
        setNowPlaying(data.movies || []);
      }
    } catch (error) {
      console.error("fetchNowPlaying error:", error);
      setNowPlaying([]);
    }
  };

  // ===== Effects =====
  useEffect(() => {
    fetchShows(); // always load public shows
    fetchNowPlaying();
  }, []);

  useEffect(() => {
    // if (user) {
    //   fetchIsAdmin();
    //   fetchFavoriteMovies();
    // }
  }, []);

  // ===== Context Value =====
  const value = {
    api, // axios instance (if needed outside)
    fetchIsAdmin,
    fetchFavoriteMovies,
    // user,
    // getToken,
    navigate,
    isAdmin,
    shows,
    nowPlaying,
    favoriteMovies,
    image_base_url,
    getImageUrl, // Add the helper function to context
  };

  return (
    <AppContext.Provider value={value}>{children}</AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
