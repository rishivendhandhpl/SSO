// components/TitleBar.jsx
import React, { useState } from "react";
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
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Logout, Person, Settings } from "@mui/icons-material";
import KeyIcon from "@mui/icons-material/Key";

const TitleBar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <Box
      sx={{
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
      <Box sx={{ width: "232px", marginRight: "12px" }}>
        <IconButton
          onClick={handleClick}
          sx={{
            display: "flex",
            alignItems: "center",
            width: "232px",
            height: "56px",
            gap: 3.5,
            p: 0,
            borderRadius: 2,
            "&:hover": {
              backgroundColor: "action.hover",
            },
          }}
        >
          <Avatar sx={{ width: 32, height: 32 }} />
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 16,
              letterSpacing: "0.48px",
              color: "text.primary",
            }}
          >
            Tenant Name
          </Typography>
          <ArrowDropDownIcon fontSize="medium" color="primary" />
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          PaperProps={{
            sx: { minWidth: 225, borderRadius: 2, overflow: "hidden" },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <MenuItem onClick={handleClose}>
            <ListItemIcon>
              <Person fontSize="small" color="primary" />
            </ListItemIcon>
            My Profile
          </MenuItem>
          <Divider />

          <MenuItem onClick={handleClose}>
            <ListItemIcon>
              <KeyIcon fontSize="small" color="primary" />
            </ListItemIcon>
            Change Password
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleClose} sx={{ color: "error.main" }}>
            <ListItemIcon>
              <Logout fontSize="small" color="error" />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};

export default TitleBar;
