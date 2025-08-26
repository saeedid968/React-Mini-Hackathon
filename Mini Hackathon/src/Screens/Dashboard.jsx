import { AppBar, Toolbar, Typography, Button, Box, Paper, Grid } from "@mui/material";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      toast.info("Logged out successfully 👋");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to logout");
    }
  };

  return (
    <Box className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <AppBar position="static" className="!bg-gray-900">
        <Toolbar className="flex justify-between">
          <Typography variant="h6" className="font-bold">
            My Dashboard
          </Typography>
          <Box className="flex items-center gap-4">
            <Typography variant="body1" className="text-white">
              Welcome, {user?.displayName || user?.email}
            </Typography>
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Welcome Section */}
      <Box className="p-6">
        <Typography variant="h4" className="font-bold text-gray-800 mb-2">
          Welcome Back, {user?.displayName || "User"}! 👋
        </Typography>
        <Typography variant="body1" className="text-gray-600">
          Here's a quick overview of your dashboard.
        </Typography>
        <Typography variant="body2" className="text-gray-500 mt-2">
          User ID: {user?.uid}
        </Typography>
      </Box>

      {/* Cards Section */}
      <Grid container spacing={3} className="p-6">
        <Grid item xs={12} md={4}>
          <Paper className="p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <Typography variant="h6" className="font-semibold text-gray-800 mb-2">
              Profile
            </Typography>
            <Typography className="text-gray-600 mb-4">
              View and update your personal details.
            </Typography>
            <Typography variant="body2" className="text-gray-500">
              Email: {user?.email}
            </Typography>
            <Typography variant="body2" className="text-gray-500">
              Name: {user?.displayName || "Not set"}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper className="p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <Typography variant="h6" className="font-semibold text-gray-800 mb-2">
              Account Info
            </Typography>
            <Typography className="text-gray-600 mb-4">
              Your account information and status.
            </Typography>
            <Typography variant="body2" className="text-gray-500">
              Status: Active
            </Typography>
            <Typography variant="body2" className="text-gray-500">
              Member since: Today
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper className="p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <Typography variant="h6" className="font-semibold text-gray-800 mb-2">
              Settings
            </Typography>
            <Typography className="text-gray-600">
              Manage your account preferences and privacy.
            </Typography>
          </Paper>
        </Grid>
      </Grid>


    </Box>
  );
}