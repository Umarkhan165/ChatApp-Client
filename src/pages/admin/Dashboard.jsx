import { useFetchData } from "6pp";
import {
  AdminPanelSettings as AdminPanelSettingsIcon,
  Group as GroupIcon,
  Message as MessageIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import {
  Box,
  Container,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import moment from "moment";
import React from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import { DoughnutChart, LineChart } from "../../components/specific/Charts";
import {
  CurveButton,
  SearchField,
} from "../../components/styles/StyledComponents";
import { matBlack } from "../../constants/color";
import { server } from "../../constants/config";
import { useErrors } from "../../hooks/hook";

const Dashboard = () => {
  const { loading, data, error } = useFetchData({
    url: `${server}/api/v1/admin/stats`,
    key: "dashboard-stats",
    credentials: "include",
  });

  const { stats } = data || {};

  useErrors([
    {
      isError: error,
      error: error,
    },
  ]);

  const Appbar = (
    <Paper
      elevation={3}
      sx={{ padding: "2rem", margin: "2rem 0", borderRadius: "1rem" }}
    >
      <Stack direction={"row"} alignItems={"center"} spacing={"1rem"}>
        <AdminPanelSettingsIcon sx={{ fontSize: "3rem" }} />

        <SearchField placeholder="Search..." />

        <CurveButton>Search</CurveButton>
        <Box flexGrow={1} />
        <Typography
          display={{
            xs: "none",
            lg: "block",
          }}
          color={"rgba(0,0,0,0.7)"}
          textAlign={"center"}
        >
          {moment().format("dddd, D MMMM YYYY")}
        </Typography>

        <NotificationsIcon />
      </Stack>
    </Paper>
  );

  const Widgets = (
    <Stack
      direction={{
        xs: "column",
        sm: "row",
      }}
      spacing="2rem"
      justifyContent="space-between"
      alignItems={"center"}
      margin={"2rem 0"}
    >
      <Widget
        title={"Users"}
        value={stats?.usersCount}
        Icon={<PersonIcon />}
        color="linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)"
      />
      <Widget
        title={"Chats"}
        value={stats?.totalChatsCount}
        Icon={<GroupIcon />}
        color="linear-gradient(135deg, #EC4899 0%, #D946EF 100%)"
      />
      <Widget
        title={"Messages"}
        value={stats?.messagesCount}
        Icon={<MessageIcon />}
        color="linear-gradient(135deg, #10B981 0%, #059669 100%)"
      />
    </Stack>
  );

  return (
    <AdminLayout>
      {loading ? (
        <Skeleton height={"100vh"} />
      ) : (
        <Container component={"main"} maxWidth="lg" sx={{ py: 3 }}>
          {Appbar}

          <Stack
            direction={{
              xs: "column",
              lg: "row",
            }}
            flexWrap={"wrap"}
            justifyContent={"center"}
            alignItems={{
              xs: "center",
              lg: "stretch",
            }}
            sx={{ gap: "2rem" }}
          >
            <Paper
              elevation={0}
              sx={{
                padding: "2rem",
                borderRadius: "20px",
                width: "100%",
                maxWidth: "45rem",
                border: "1px solid #E2E8F0",
                background: "#FFFFFF",
              }}
            >
              <Typography margin={"0 0 1.5rem 0"} variant="h5" fontWeight={800}>
                Message Analytics
              </Typography>

              <LineChart value={stats?.messagesChart || []} />
            </Paper>

            <Paper
              elevation={0}
              sx={{
                padding: "2rem",
                borderRadius: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: { xs: "100%", sm: "50%" },
                position: "relative",
                maxWidth: "25rem",
                border: "1px solid #E2E8F0",
                background: "#FFFFFF",
              }}
            >
              <DoughnutChart
                labels={["Single Chats", "Group Chats"]}
                value={[
                  stats?.totalChatsCount - stats?.groupsCount || 0,
                  stats?.groupsCount || 0,
                ]}
              />

              <Stack
                position={"absolute"}
                direction={"row"}
                justifyContent={"center"}
                alignItems={"center"}
                spacing={"0.5rem"}
                width={"100%"}
                height={"100%"}
              >
                <GroupIcon sx={{ color: "#6366F1" }} />
                <Typography fontWeight={700} color="#64748B">
                  Vs
                </Typography>
                <PersonIcon sx={{ color: "#EC4899" }} />
              </Stack>
            </Paper>
          </Stack>

          {Widgets}
        </Container>
      )}
    </AdminLayout>
  );
};

const Widget = ({ title, value = 0, Icon, color }) => (
  <Paper
    elevation={0}
    sx={{
      padding: "1.8rem",
      borderRadius: "20px",
      width: "100%",
      maxWidth: "20rem",
      background: "#FFFFFF",
      border: "1px solid #E2E8F0",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03)",
      transition: "all 0.2s ease-in-out",
      "&:hover": {
        transform: "translateY(-3px)",
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.06)",
      },
    }}
  >
    <Stack direction="row" alignItems="center" spacing="1.2rem">
      <Box
        sx={{
          background: color || "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
          borderRadius: "16px",
          width: "4.2rem",
          height: "4.2rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#FFFFFF",
          boxShadow: "0 8px 16px rgba(79, 70, 229, 0.2)",
        }}
      >
        {React.cloneElement(Icon, { sx: { fontSize: "2rem" } })}
      </Box>
      <Stack spacing={0.2}>
        <Typography variant="h4" fontWeight={800} color="#0F172A">
          {value}
        </Typography>
        <Typography variant="body2" color="#64748B" fontWeight={600}>
          {title}
        </Typography>
      </Stack>
    </Stack>
  </Paper>
);

export default Dashboard;
