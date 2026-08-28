import { Avatar, Box } from "@mui/material";
import React from "react";
import { transformImage } from "../../lib/features";

const AvatarCard = ({ avatar = [], max = 4 }) => {
  return (
    <Box
      sx={{
        width: "3.2rem",
        height: "2.8rem",
        position: "relative",
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
      }}
    >
      {avatar.length === 1 ? (
        <Avatar
          src={transformImage(avatar[0])}
          alt="Avatar"
          sx={{
            width: "2.8rem",
            height: "2.8rem",
            border: "2px solid #ffffff",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        />
      ) : (
        <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
          {avatar.slice(0, max).map((i, index) => (
            <Avatar
              key={Math.random() * 100}
              src={transformImage(i)}
              alt={`Avatar ${index}`}
              sx={{
                width: "2rem",
                height: "2rem",
                position: "absolute",
                left: `${index * 0.9}rem`,
                top: `${index * 0.2}rem`,
                border: "2px solid #ffffff",
                boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
                zIndex: index + 1,
              }}
            />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default AvatarCard;
