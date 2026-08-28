import { Box, Chip, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import React, { memo } from "react";
import { Link } from "../styles/StyledComponents";
import AvatarCard from "./AvatarCard";

const ChatItem = ({
  avatar = [],
  name,
  _id,
  groupChat = false,
  sameSender,
  isOnline,
  newMessageAlert,
  index = 0,
  handleDeleteChat,
}) => {
  return (
    <Link
      sx={{
        padding: "0",
        textDecoration: "none",
        color: "inherit",
        display: "block",
        width: "100%",
      }}
      to={`/chat/${_id}`}
      onContextMenu={(e) => handleDeleteChat(e, _id, groupChat)}
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.03 * index }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "0.8rem",
            background: sameSender
              ? "linear-gradient(135deg, #4F46E5 0%, #6366F1 100%)"
              : "transparent",
            color: sameSender ? "#ffffff" : "#0F172A",
            position: "relative",
            padding: "0.75rem 0.9rem",
            margin: "4px 8px",
            borderRadius: "14px",
            boxShadow: sameSender
              ? "0 4px 14px rgba(79, 70, 229, 0.25)"
              : "none",
            transition: "all 0.2s ease-in-out",
            cursor: "pointer",
            "&:hover": {
              bgcolor: sameSender ? undefined : "#F1F5F9",
            },
          }}
        >
          <Box sx={{ position: "relative", flexShrink: 0 }}>
            <AvatarCard avatar={avatar} />
            {isOnline && (
              <Box
                sx={{
                  width: "11px",
                  height: "11px",
                  borderRadius: "50%",
                  bgcolor: "#10B981",
                  border: "2px solid #ffffff",
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  zIndex: 10,
                }}
              />
            )}
          </Box>

          <Stack
            spacing={0.2}
            sx={{ flexGrow: 1, minWidth: 0, overflow: "hidden" }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: sameSender ? 700 : 600,
                fontSize: "0.9rem",
                color: sameSender ? "#ffffff" : "#0F172A",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {name}
            </Typography>

            {newMessageAlert && newMessageAlert.count > 0 && (
              <Chip
                label={`${newMessageAlert.count} New`}
                size="small"
                sx={{
                  height: "18px",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  bgcolor: sameSender ? "#ffffff" : "#EC4899",
                  color: sameSender ? "#4F46E5" : "#ffffff",
                  width: "fit-content",
                }}
              />
            )}
          </Stack>
        </Box>
      </motion.div>
    </Link>
  );
};

export default memo(ChatItem);
