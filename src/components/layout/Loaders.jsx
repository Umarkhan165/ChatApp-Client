import { Box, Skeleton, Stack } from "@mui/material";
import React from "react";

export const LayoutLoader = () => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "3.5fr 8.5fr",
          md: "3.2fr 5.8fr 3fr",
          lg: "2.8fr 6.4fr 2.8fr",
        },
        height: "calc(100vh - 4rem)",
        gap: "1rem",
        padding: "1rem",
        bgcolor: "#F8FAFC",
        boxSizing: "border-box",
      }}
    >
      <Box sx={{ display: { xs: "none", sm: "block" }, height: "100%" }}>
        <Skeleton variant="rounded" height={"100%"} />
      </Box>

      <Box sx={{ height: "100%", overflow: "hidden" }}>
        <Stack spacing={"1rem"}>
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} variant="rounded" height={"5rem"} />
          ))}
        </Stack>
      </Box>

      <Box sx={{ display: { xs: "none", md: "block" }, height: "100%" }}>
        <Skeleton variant="rounded" height={"100%"} />
      </Box>
    </Box>
  );
};

export const TypingLoader = () => {
  return (
    <Stack
      spacing={"0.5rem"}
      direction={"row"}
      padding={"0.5rem"}
      justifyContent={"center"}
    >
      <Skeleton
        variant="circular"
        width={12}
        height={12}
        sx={{ animationDelay: "0.1s" }}
      />
      <Skeleton
        variant="circular"
        width={12}
        height={12}
        sx={{ animationDelay: "0.2s" }}
      />
      <Skeleton
        variant="circular"
        width={12}
        height={12}
        sx={{ animationDelay: "0.4s" }}
      />
      <Skeleton
        variant="circular"
        width={12}
        height={12}
        sx={{ animationDelay: "0.6s" }}
      />
    </Stack>
  );
};
