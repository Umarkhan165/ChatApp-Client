import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import React, { memo } from "react";
import { fileProvider } from "../../lib/features";
import RenderAttachment from "./RenderAttachment";
import {
  Check as CheckIcon,
  DoneAll as DoneAllIcon,
} from "@mui/icons-material";

const MessageComponent = ({ message, user }) => {
  const {
    sender,
    content,
    attachments = [],
    createdAt,
    status = "sent",
  } = message;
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
          bgcolor: sameSender ? "#D9FDD3" : "#FFFFFF",
          color: "#111B21",
          // Tweak padding: slightly more on the right and bottom to make room for the absolute positioned time
          padding: "0.4rem 0.6rem 0.5rem 0.6rem",
          borderRadius: sameSender
            ? "12px 0px 12px 12px"
            : "0px 12px 12px 12px",
          boxShadow: "0 1px 2px rgba(0, 0, 0, 0.1)",
          wordBreak: "break-word",
          position: "relative", // Required for absolute positioning of the time
          display: "inline-block", // Keeps the bubble wrapped tightly to content
          minWidth: "120px", // Ensures it doesn't squish too small
        }}
      >
        {!sameSender && (
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              color: "#0284C7",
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
            sx={{
              fontSize: "0.95rem",
              lineHeight: 1.4,
              // Add invisible padding to the end of the text so it doesn't overlap the time
              paddingRight: "45px",
              paddingBottom: "8px",
            }}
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
              paddingBottom: "15px",
            }}
          >
            {attachments.map((attachment, index) => {
              const url = attachment.url;
              const file = fileProvider(url);
              return (
                <Box
                  key={index}
                  sx={{
                    borderRadius: "8px",
                    overflow: "hidden",
                    "& img, & video": {
                      maxWidth: "100%",
                      maxHeight: "220px",
                      objectFit: "cover",
                      display: "block",
                    },
                  }}
                >
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    {RenderAttachment(file, url)}
                  </a>
                </Box>
              );
            })}
          </Box>
        )}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "2px",
            position: "absolute",
            bottom: "4px",
            right: "8px",
          }}
        >
          <Typography
            variant="caption"
            sx={{ fontSize: "0.65rem", color: "#667781" }}
          >
            {timeAgo}
          </Typography>

          {sameSender && (
            <Box
              sx={{ display: "flex", alignItems: "center", marginLeft: "2px" }}
            >
              {status === "sent" && (
                <CheckIcon sx={{ fontSize: "1rem", color: "#8696A0" }} />
              )}
              {status === "delivered" && (
                <DoneAllIcon sx={{ fontSize: "1rem", color: "#8696A0" }} />
              )}
              {status === "read" && (
                <DoneAllIcon sx={{ fontSize: "1rem", color: "#53BDEB" }} />
              )}
            </Box>
          )}
        </Box>
      </Box>
    </motion.div>
  );
};

export default memo(MessageComponent);
