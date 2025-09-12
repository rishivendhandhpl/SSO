import { useLocation, useNavigate } from "react-router-dom"; // For navigation
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Divider,
  Typography,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import HelpIcon from "@mui/icons-material/Help";
import LogoutIcon from "@mui/icons-material/Logout";
import logo from "../assets/logo.png";
import nps_sso1 from "../assets/nps_sso1.png";
import csat_sso from "../assets/csat_sso.png";
import billing_sso from "../assets/billing_sso.png";
import useLogout from "./logout";

const drawerWidth = 240;

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useLogout();

  const menuItems = [
    { text: "Home", icon: <HomeIcon />, path: "/dashboard" },
    {
      text: "NPS",
      icon: (
        <img
          src={nps_sso1}
          alt="NPS"
          style={{ width: 24, height: 24, objectFit: "contain" }}
        />
      ),
      path: "/nps",
    },
    {
      text: "CSAT",
      icon: (
        <img
          src={csat_sso}
          alt="CSAT"
          style={{ width: 24, height: 24, objectFit: "contain" }}
        />
      ),
      path: "/csat",
    },
    {
      text: "Billing",
      icon: (
        <img
          src={billing_sso}
          alt="Bill"
          style={{ width: 24, height: 24, objectFit: "contain" }}
        />
      ),
      path: "/billing",
    },
    { text: "Help", icon: <HelpIcon />, path: "/help" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#1E293B",
          color: "#fff",
          padding: 0,
          borderRight: "none",
        },
      }}
    >
      <Box
        sx={{
          overflow: "auto",
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        {/* Logo Section */}
        <Box
          sx={{
            height: "80px",
            width: "100%",
            backgroundColor: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={logo}
            alt="Logo"
            style={{
              maxHeight: "60px",
              maxWidth: "80%",
              objectFit: "contain",
            }}
          />
        </Box>

        {/* Menu Items */}
        <List sx={{ mt: 1 }}>
          <Typography
            sx={{
              letterSpacing: "0.48px",
              fontSize: "16px",
              marginLeft: "24px",
              marginBottom: "14px",
            }}
          >
            NAVIGATION
          </Typography>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => navigate(item.path)}
                selected={location.pathname.startsWith(item.path)}
                sx={{
                  mx: 1,
                  borderRadius: "6px",
                  transition: "transform 0.2s ease-in-out",
                  "&.Mui-selected": {
                    backgroundColor: "#2563EB",
                    "&:hover": {
                      backgroundColor: "#2563EB", // keep active same on hover
                      transform: "scale(1)", // no zoom for active
                    },
                  },
                  "&:hover": {
                    transform: "scale(1.03)", // zoom in on hover (non-active)
                  },
                }}
              >
                <ListItemIcon sx={{ color: "#fff" }}>{item.icon}</ListItemIcon>
                <ListItemText
                  sx={{ marginLeft: -1, marginBottom: "8px" }}
                  primary={item.text}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        {/* Push logout to bottom */}
        <Box sx={{ flexGrow: 1 }} />

        <Divider sx={{ backgroundColor: "#505050" }} />
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={logout}>
              <ListItemIcon sx={{ color: "#fff" }}>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
}
