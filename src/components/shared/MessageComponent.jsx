import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import React, { memo } from "react";
import { fileProvider } from "../../lib/features";
import RenderAttachment from "./RenderAttachment";

const MessageComponent = ({ message, user }) => {
  const { sender, content, attachments = [], createdAt } = message;
  const sameSender = sender?._id === user?._id;

  const timeAgo = new Date(createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        alignSelf: sameSender ? "flex-end" : "flex-start",
        maxWidth: "75%",
        marginBottom: "0.8rem",
      }}
    >
      <Box
        sx={{
          bgcolor: sameSender ? "#4F46E5" : "#FFFFFF",
          color: sameSender ? "#FFFFFF" : "#0F172A",
          padding: "0.8rem 1.1rem",
          borderRadius: sameSender
            ? "18px 18px 4px 18px"
            : "18px 18px 18px 4px",
          boxShadow: sameSender
            ? "0 4px 12px rgba(79, 70, 229, 0.2)"
            : "0 2px 8px rgba(0, 0, 0, 0.05)",
          border: sameSender ? "none" : "1px solid #E2E8F0",
          wordBreak: "break-word",
        }}
      >
        {!sameSender && (
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              color: "#6366F1",
              display: "block",
              marginBottom: "0.2rem",
            }}
          >
            {sender?.name}
          </Typography>
        )}

        {content && (
          <Typography
            variant="body2"
            sx={{ fontSize: "0.92rem", lineHeight: 1.5 }}
          >
            {content}
          </Typography>
        )}

        {attachments.length > 0 && (
          <Box
            sx={{
              marginTop: "0.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            {attachments.map((attachment, index) => {
              const url = attachment.url;
              const file = fileProvider(url);

              return (
                <Box
                  key={index}
                  sx={{
                    borderRadius: "10px",
                    overflow: "hidden",
                    maxWidth: "100%",
                    "& img, & video": {
                      maxWidth: "100%",
                      maxHeight: "220px",
                      objectFit: "cover",
                      borderRadius: "10px",
                      display: "block",
                    },
                  }}
                >
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    style={{ color: sameSender ? "#E0E7FF" : "#4F46E5" }}
                  >
                    {RenderAttachment(file, url)}
                  </a>
                </Box>
              );
            })}
          </Box>
        )}

        <Typography
          variant="caption"
          sx={{
            fontSize: "0.68rem",
            display: "block",
            textAlign: "right",
            marginTop: "0.3rem",
            opacity: 0.8,
            color: sameSender ? "#E0E7FF" : "#64748B",
          }}
        >
          {timeAgo}
        </Typography>
      </Box>
    </motion.div>
  );
};

export default memo(MessageComponent);
