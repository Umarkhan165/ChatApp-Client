import {
  Close as CloseIcon,
  Dashboard as DashboardIcon,
  ExitToApp as ExitToAppIcon,
  Groups as GroupsIcon,
  ManageAccounts as ManageAccountsIcon,
  Menu as MenuIcon,
  Message as MessageIcon,
} from "@mui/icons-material";
import {
  Box,
  Drawer,
  Grid,
  IconButton,
  Stack,
  Typography,
  styled,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link as LinkComponent, Navigate, useLocation } from "react-router-dom";
import { grayColor, matBlack } from "../../constants/color";
import { useDispatch, useSelector } from "react-redux";
import { adminLogout, getAdmin } from "../../redux/thunks/admin";
import { LayoutLoader } from "./Loaders";

const Link = styled(LinkComponent)`
  text-decoration: none;
  border-radius: 2rem;
  padding: 1rem 2rem;
  color: black;
  &:hover {
    color: rgba(0, 0, 0, 0.54);
  }
`;

const adminTabs = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: <DashboardIcon />,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: <ManageAccountsIcon />,
  },
  {
    name: "Chats",
    path: "/admin/chats",
    icon: <GroupsIcon />,
  },
  {
    name: "Messages",
    path: "/admin/messages",
    icon: <MessageIcon />,
  },
];

const Sidebar = ({ w = "100%" }) => {
  const location = useLocation();
  const dispatch = useDispatch();

  const logoutHandler = () => {
    dispatch(adminLogout());
  };

  return (
    <Box
      sx={{
        width: w,
        height: "100%",
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0F172A 0%, #1E293B 100%)",
        color: "#FFFFFF",
        p: "2.5rem 1.5rem",
        boxShadow: "4px 0 20px rgba(0, 0, 0, 0.05)",
      }}
    >
      <Stack spacing={4}>
        <Stack direction="row" alignItems="center" spacing={1.5} px={1}>
          <Box
            sx={{
              bgcolor: "rgba(99, 102, 241, 0.2)",
              borderRadius: "10px",
              p: 0.8,
              display: "flex",
              alignItems: "center",
            }}
          >
            <DashboardIcon sx={{ color: "#818CF8", fontSize: "1.5rem" }} />
          </Box>
          <Typography variant="h6" fontWeight={800} letterSpacing="-0.02em">
            Admin Panel
          </Typography>
        </Stack>

        <Stack spacing={1}>
          {adminTabs.map((tab) => {
            const isActive = location.pathname === tab.path;
            return (
              <Link
                key={tab.path}
                to={tab.path}
                sx={{
                  textDecoration: "none",
                  borderRadius: "12px",
                  padding: "0.85rem 1.2rem",
                  color: isActive ? "#FFFFFF" : "#94A3B8",
                  background: isActive
                    ? "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)"
                    : "transparent",
                  boxShadow: isActive ? "0 4px 14px rgba(79, 70, 229, 0.3)" : "none",
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    color: "#FFFFFF",
                    background: isActive
                      ? "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)"
                      : "rgba(255, 255, 255, 0.06)",
                    transform: "translateX(2px)",
                  },
                }}
              >
                <Stack direction={"row"} alignItems={"center"} spacing={1.5}>
                  {React.cloneElement(tab.icon, {
                    sx: { color: isActive ? "#FFFFFF" : "#94A3B8", fontSize: "1.3rem" },
                  })}
                  <Typography fontWeight={isActive ? 700 : 600} fontSize="0.95rem">
                    {tab.name}
                  </Typography>
                </Stack>
              </Link>
            );
          })}

          <Box
            onClick={logoutHandler}
            sx={{
              cursor: "pointer",
              borderRadius: "12px",
              padding: "0.85rem 1.2rem",
              color: "#EF4444",
              transition: "all 0.2s ease-in-out",
              mt: 2,
              "&:hover": {
                background: "rgba(239, 68, 68, 0.1)",
              },
            }}
          >
            <Stack direction={"row"} alignItems={"center"} spacing={1.5}>
              <ExitToAppIcon sx={{ fontSize: "1.3rem" }} />
              <Typography fontWeight={600} fontSize="0.95rem">
                Logout
              </Typography>
            </Stack>
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
};

const AdminLayout = ({ children }) => {
  const dispatch = useDispatch();
  const { isAdmin, adminLoader } = useSelector((state) => state.auth);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    dispatch(getAdmin());
  }, [dispatch]);

  const handleMobile = () => setIsMobile(!isMobile);

  const handleClose = () => setIsMobile(false);

  if (adminLoader) return <LayoutLoader />;

  if (!isAdmin) return <Navigate to="/admin" />;

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "3fr 9fr", lg: "2.5fr 9.5fr" },
        minHeight: "100vh",
      }}
    >
      <Box
        sx={{
          display: { xs: "block", md: "none" },
          position: "fixed",
          right: "1rem",
          top: "1rem",
          zIndex: 10,
        }}
      >
        <IconButton onClick={handleMobile}>
          {isMobile ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Box>

      <Box sx={{ display: { xs: "none", md: "block" } }}>
        <Sidebar />
      </Box>

      <Box
        sx={{
          bgcolor: grayColor,
          minHeight: "100vh",
          overflowY: "auto",
        }}
      >
        {children}
      </Box>

      <Drawer open={isMobile} onClose={handleClose}>
        <Sidebar w="50vw" />
      </Drawer>
    </Box>
  );
};

export default AdminLayout;
