import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  ListItemIcon,
  Divider,
} from "@mui/material";
import { Logout, Person } from "@mui/icons-material";
import KeyIcon from "@mui/icons-material/Key";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { jwtDecode } from "jwt-decode";
import { Dropdown } from "../assets/icons";
import useLogout from "./logout";
import ChangePassword from "./changePassword";

const TitleBar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();
  const [tenantName, setTenantName] = useState(null);

  // Modal states
  const [openModal, setOpenModal] = useState(false);

  const handleLogout = useLogout();
  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    const fetchTenant = async () => {
      try {
        if (!token) return;
        const { tenant_id } = jwtDecode(token);
        const response = await api.get(`/api/tenantbyid/${tenant_id}`);
        setTenantName(response.data.tenant.tenant_name);
      } catch (error) {
        console.error("Error fetching tenant details:", error);
      }
    };
    fetchTenant();
  }, [token]);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleChangePassword = () => {
    setOpenModal(true);
    handleClose();
  };

  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        height: "80px",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Logo + Text */}
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box sx={{ marginLeft: "272px", marginTop: "12px" }}>
          <Typography sx={{ fontSize: "24px", fontWeight: "bold" }}>
            Welcome to CX Analytix
          </Typography>
          <Typography sx={{ fontSize: "16px" }}>
            Measure and improve your customer experience with powerful analytics
            tools
          </Typography>
        </Box>
      </Box>

      {/* Tenant Name Dropdown */}
      <Box
        sx={{
          width: "232px",
          marginRight: "12px",
          display: "flex",
          justifyContent: "center",
          border: "1px solid rgba(0, 0, 0, 0.10)",
          borderRadius:"6px"
        }}
      >
        <IconButton
          onClick={handleClick}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "232px",
            height: "56px",
            p: "15px",
            borderRadius: 2,
            "&:hover": { backgroundColor: "action.hover" },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <Avatar
              sx={{
                width: "38px",
                height: "38px",
                color: "#000000",
                backgroundColor: "#DBF0F9",
              }}
            />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 16,
                letterSpacing: "0.48px",
                color: "text.primary",
              }}
            >
              {tenantName || "Tenant"}
            </Typography>
          </Box>
          <Dropdown />
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          PaperProps={{
            sx: { minWidth: 220, borderRadius: 2, overflow: "hidden" },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <MenuItem onClick={() => navigate("/MyProfile")}>
            <ListItemIcon>
              <Person fontSize="small" color="primary" />
            </ListItemIcon>
            My Profile
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleChangePassword}>
            <ListItemIcon>
              <KeyIcon fontSize="small" color="primary" />
            </ListItemIcon>
            Change Password
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout} sx={{ color: "error.main" }}>
            <ListItemIcon>
              <Logout fontSize="small" color="error" />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
      </Box>

      {/* Change Password Modal */}

      <ChangePassword open={openModal} onClose={() => setOpenModal(false)} />
    </Box>
  );
};

export default TitleBar;
