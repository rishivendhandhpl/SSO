import { Box } from "@mui/material";
import Sidebar from "./sidebar";
import TitleBar from "./titlebar";

const Layout = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column"}}>
      {/* Title bar at top */}
      <Box sx={{ flexShrink: 0 }}>
        <TitleBar />
      </Box>

      {/* Content area: Sidebar on left + main content */}
      <Box sx={{ display: "flex" }}>
          <Sidebar />

        {/* Main content */}
      </Box>
    </Box>
  );
};

export default Layout;
