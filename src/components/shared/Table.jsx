import { Box, Container, Paper, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import React from "react";

const Table = ({ rows, columns, heading, rowHeight = 60 }) => {
  return (
    <Container
      maxWidth="lg"
      sx={{
        py: 4,
        minHeight: "100vh",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          padding: { xs: "1.5rem", md: "2rem 3rem" },
          borderRadius: "20px",
          width: "100%",
          overflow: "hidden",
          background: "#FFFFFF",
          border: "1px solid #E2E8F0",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03)",
        }}
      >
        <Typography
          variant="h5"
          fontWeight={800}
          color="#0F172A"
          sx={{
            mb: 3,
            textAlign: "left",
            letterSpacing: "-0.01em",
          }}
        >
          {heading}
        </Typography>

        <Box sx={{ height: "calc(100vh - 220px)", width: "100%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            rowHeight={rowHeight}
            disableRowSelectionOnClick
            sx={{
              border: "none",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              "& .MuiDataGrid-columnHeaders": {
                bgcolor: "#0F172A",
                color: "#FFFFFF",
                borderRadius: "12px",
                fontWeight: 700,
                fontSize: "0.9rem",
              },
              "& .MuiDataGrid-columnHeader": {
                bgcolor: "#0F172A",
                color: "#FFFFFF",
              },
              "& .MuiDataGrid-columnHeaderTitle": {
                fontWeight: 700,
                color: "#FFFFFF",
              },
              "& .MuiDataGrid-row": {
                borderRadius: "8px",
                my: 0.5,
                "&:hover": {
                  bgcolor: "#F8FAFC",
                },
              },
              "& .MuiDataGrid-cell": {
                borderBottom: "1px solid #F1F5F9",
                alignItems: "center",
                display: "flex",
              },
            }}
          />
        </Box>
      </Paper>
    </Container>
  );
};

export default Table;
