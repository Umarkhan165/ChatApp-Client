import {
  Forum as ForumIcon,
  PersonSearch as PersonSearchIcon,
} from "@mui/icons-material";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import { useDispatch } from "react-redux";
import AppLayout from "../components/layout/AppLayout";
import { setIsSearch } from "../redux/reducers/misc";

const Home = () => {
  const dispatch = useDispatch();

  return (
    <Box
      sx={{
        bgcolor: "#F8FAFC",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
        boxSizing: "border-box",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          padding: "3rem 2.5rem",
          textAlign: "center",
          maxWidth: "28rem",
          width: "100%",
          borderRadius: "24px",
          background: "#FFFFFF",
          border: "1px solid #E2E8F0",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.04)",
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Box
            sx={{
              width: "4.5rem",
              height: "4.5rem",
              borderRadius: "20px",
              background: "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0 8px 20px rgba(79, 70, 229, 0.15)",
            }}
          >
            <ForumIcon sx={{ fontSize: "2.3rem", color: "#4F46E5" }} />
          </Box>

          <Stack spacing={1}>
            <Typography variant="h5" fontWeight={800} color="#0F172A">
              Welcome to Chattu!
            </Typography>

            <Typography
              variant="body2"
              color="#64748B"
              sx={{ lineHeight: 1.6 }}
            >
              Select a friend from the left sidebar to start messaging, or
              search for new people to add.
            </Typography>
          </Stack>

          <Button
            variant="contained"
            color="primary"
            startIcon={<PersonSearchIcon />}
            onClick={() => dispatch(setIsSearch(true))}
            sx={{
              borderRadius: "14px",
              px: 3,
              py: 1.2,
              fontWeight: 700,
              bgcolor: "#4F46E5",
              "&:hover": { bgcolor: "#4338CA" },
            }}
          >
            Find People
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default AppLayout()(Home);
