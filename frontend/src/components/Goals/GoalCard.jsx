import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Button,
  IconButton,
  Divider,
  TextField
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const GoalCard = ({
  title,
  icon,
  target,
  current,
  estimatedMonths,
  onAddMoney,
  onEdit,
  onDelete
}) => {

  const progress = Math.round((current / target) * 100);
  const remaining = target - current;

  const [showForm, setShowForm] = useState(false);
  const [amount, setAmount] = useState("");

  const handleSave = () => {
    if (!amount) return;

    if (onAddMoney) {
      onAddMoney(Number(amount));
    }

    setAmount("");
    setShowForm(false);
  };

  return (
    <Card
      sx={{
        borderRadius: 4,
        p: 2,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
      }}
    >
      <CardContent>

        {!showForm ? (
          <>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center">

              <Box display="flex" alignItems="center" gap={2}>
                <Box
                  sx={{
                    background: "#e6f2f5",
                    p: 2,
                    borderRadius: 2
                  }}
                >
                  {icon}
                </Box>

                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    {title}
                  </Typography>

                  <Typography color="text.secondary">
                    Target: ₹{target.toLocaleString()}
                  </Typography>
                </Box>
              </Box>

              <Box>
                <IconButton onClick={onEdit}>
                  <EditIcon />
                </IconButton>

                <IconButton onClick={onDelete} color="error">
                  <DeleteIcon />
                </IconButton>
              </Box>

            </Box>

            {/* Progress */}
            <Box mt={3}>
              <Box display="flex" justifyContent="space-between">
                <Typography color="text.secondary">Progress</Typography>
                <Typography color="primary">{progress}%</Typography>
              </Box>

              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  mt: 1
                }}
              />
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Current & Remaining */}
            <Box display="flex" justifyContent="space-between">
              <Box>
                <Typography color="text.secondary">Current</Typography>
                <Typography fontWeight="bold">
                  ₹{current.toLocaleString()}
                </Typography>
              </Box>

              <Box>
                <Typography color="text.secondary">Remaining</Typography>
                <Typography fontWeight="bold">
                  ₹{remaining.toLocaleString()}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Estimated completion */}
            <Box display="flex" justifyContent="space-between" mb={2}>
              <Typography color="text.secondary">
                Estimated completion
              </Typography>

              <Typography>{estimatedMonths} months</Typography>
            </Box>

            {/* Button */}
            <Button
              variant="contained"
              fullWidth
              onClick={() => setShowForm(true)}
              sx={{
                borderRadius: 3,
                textTransform: "none",
                py: 1.5
              }}
            >
              Add Money
            </Button>
          </>
        ) : (
          <>
            {/* Add Money Form */}
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Add Money
            </Typography>

            <TextField
              label="Amount"
              type="number"
              fullWidth
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 2, borderRadius: 3 }}
              onClick={handleSave}
            >
              Save
            </Button>

            <Button
              fullWidth
              sx={{ mt: 1 }}
              onClick={() => setShowForm(false)}
            >
              Cancel
            </Button>
          </>
        )}

      </CardContent>
    </Card>
  );
};

export default GoalCard;