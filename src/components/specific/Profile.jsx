import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import FaceIcon from "@mui/icons-material/Face";
import InfoIcon from "@mui/icons-material/Info";
import { Avatar, Box, Stack, Typography } from "@mui/material";
import moment from "moment";
import React from "react";
import { transformImage } from "../../lib/features";

const Profile = ({ user }) => {
  return (
    <Stack
      spacing={2.5}
      direction={"column"}
      alignItems={"center"}
      width="100%"
    >
      {/* Glowing Avatar Wrapper */}
      <Box
        sx={{
          position: "relative",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          mt: 1,
          mb: 1,
        }}
      >
        {/* Soft Ambient Background Glow */}
        <Box
          sx={{
            position: "absolute",
            width: 144,
            height: 144,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #6366F1 0%, #EC4899 100%)",
            filter: "blur(16px)",
            opacity: 0.45,
          }}
        />

        {/* Gradient Border Frame */}
        <Box
          sx={{
            p: "3px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #6366F1 0%, #EC4899 100%)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
            zIndex: 1,
          }}
        >
          <Avatar
            src={transformImage(user?.avatar?.url)}
            alt={user?.name || "User Avatar"}
            sx={{
              width: 132,
              height: 132,
              border: "3px solid #0F172A",
              objectFit: "cover",
            }}
          />
        </Box>
      </Box>

      {/* Profile Header */}
      <Box textAlign="center" mb={1}>
        <Typography
          variant="h5"
          fontWeight={700}
          sx={{
            background: "linear-gradient(135deg, #FFFFFF 0%, #CBD5E1 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "0.5px",
          }}
        >
          {user?.name || "User Profile"}
        </Typography>
        <Typography variant="caption" color="#64748B" fontWeight={500}>
          @{user?.username || "username"}
        </Typography>
      </Box>

      {/* Info Cards Grid */}
      <Stack spacing={1.5} width="100%">
        <ProfileCard
          heading="Bio"
          text={user?.bio || "No bio available"}
          Icon={<InfoIcon sx={{ fontSize: 20, color: "#818CF8" }} />}
          accentColor="rgba(129, 140, 248, 0.12)"
        />
        <ProfileCard
          heading="Username"
          text={user?.username ? `@${user.username}` : "N/A"}
          Icon={<AlternateEmailIcon sx={{ fontSize: 20, color: "#F472B6" }} />}
          accentColor="rgba(244, 114, 182, 0.12)"
        />
        <ProfileCard
          heading="Full Name"
          text={user?.name}
          Icon={<FaceIcon sx={{ fontSize: 20, color: "#34D399" }} />}
          accentColor="rgba(52, 211, 153, 0.12)"
        />
        <ProfileCard
          heading="Member Since"
          text={
            user?.createdAt
              ? moment(user?.createdAt).format("MMMM YYYY")
              : "Recently"
          }
          Icon={<CalendarMonthIcon sx={{ fontSize: 20, color: "#FBBF24" }} />}
          accentColor="rgba(251, 191, 36, 0.12)"
        />
      </Stack>
    </Stack>
  );
};

const ProfileCard = ({ text, Icon, heading, accentColor }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 2,
      bgcolor: "rgba(30, 41, 59, 0.4)",
      backdropFilter: "blur(12px)",
      borderRadius: "16px",
      padding: "0.85rem 1.1rem",
      border: "1px solid rgba(255, 255, 255, 0.07)",
      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
      "&:hover": {
        bgcolor: "rgba(30, 41, 59, 0.7)",
        borderColor: "rgba(255, 255, 255, 0.15)",
        transform: "translateY(-2px)",
        boxShadow: "0 6px 20px rgba(0, 0, 0, 0.2)",
      },
    }}
  >
    {/* Icon Badge */}
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "2.6rem",
        height: "2.6rem",
        borderRadius: "12px",
        bgcolor: accentColor,
        flexShrink: 0,
      }}
    >
      {Icon}
    </Box>

    {/* Content */}
    <Stack spacing={0.2} overflow="hidden" width="100%">
      <Typography
        variant="caption"
        color="#94A3B8"
        fontWeight={500}
        sx={{
          fontSize: "0.72rem",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {heading}
      </Typography>
      <Typography
        variant="body2"
        fontWeight={600}
        color="#F8FAFC"
        sx={{
          wordBreak: "break-word",
          lineHeight: 1.3,
        }}
      >
        {text || "N/A"}
      </Typography>
    </Stack>
  </Box>
);

export default Profile;
