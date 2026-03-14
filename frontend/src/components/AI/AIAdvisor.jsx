import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  IconButton,
  Button,
  Avatar,
  Stack
} from "@mui/material";

import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

const AIAdvisor = () => {

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I'm your AI Financial Advisor. How can I help you today?"
    }
  ]);

  const [input, setInput] = useState("");

  const quickQuestions = [
    "How can I reduce my expenses?",
    "What's my spending pattern?",
    "How to save more money?",
    "Am I on track with my goals?"
  ];

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMessage = { sender: "user", text };

    const botMessage = {
      sender: "bot",
      text: "Based on your spending patterns, Food & Dining is your highest expense category. Consider reducing restaurant spending and planning meals at home."
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  return (
    <Box>


      <Stack direction={{ xs: "column", md: "row" }} spacing={3}>

        {/* Chat Panel */}
        <Card sx={{ flex: 2, borderRadius: 4 }}>
          <CardContent>

            {/* Messages */}
            <Box
              sx={{
                height: 400,
                overflowY: "auto",
                mb: 2,
                pr: 1
              }}
            >

              {messages.map((msg, index) => (
                <Box
                  key={index}
                  display="flex"
                  justifyContent={msg.sender === "user" ? "flex-end" : "flex-start"}
                  mb={2}
                  alignItems="flex-start"
                  gap={1}
                >

                  {msg.sender === "bot" && (
                    <Avatar sx={{ bgcolor: "#1b8ea6" }}>
                      <SmartToyIcon />
                    </Avatar>
                  )}

                  <Box
                    sx={{
                      background:
                        msg.sender === "user"
                          ? "#1b8ea6"
                          : "#e5e7eb",
                      color: msg.sender === "user" ? "white" : "black",
                      px: 2,
                      py: 1.5,
                      borderRadius: 3,
                      maxWidth: "70%"
                    }}
                  >
                    {msg.text}
                  </Box>

                  {msg.sender === "user" && (
                    <Avatar sx={{ bgcolor: "#e5e7eb", color: "black" }}>
                      <PersonIcon />
                    </Avatar>
                  )}
                </Box>
              ))}

            </Box>

            {/* Input */}
            <Box display="flex" gap={1}>
              <TextField
                fullWidth
                placeholder="Ask me anything about your finances..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />

              <IconButton
                onClick={() => sendMessage(input)}
                sx={{
                  bgcolor: "#1b8ea6",
                  color: "white",
                  "&:hover": { bgcolor: "#14798d" }
                }}
              >
                <SendIcon />
              </IconButton>
            </Box>

          </CardContent>
        </Card>

        {/* Quick Questions */}
        <Card sx={{ flex: 1, borderRadius: 4 }}>
          <CardContent>

            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <AutoAwesomeIcon color="primary" />
              <Typography variant="h6" fontWeight="bold">
                Quick Questions
              </Typography>
            </Box>

            <Stack spacing={2}>
              {quickQuestions.map((q, index) => (
                <Button
                  key={index}
                  fullWidth
                  onClick={() => sendMessage(q)}
                  sx={{
                    justifyContent: "flex-start",
                    textTransform: "none",
                    background: "#f1f5f9",
                    color: "black",
                    borderRadius: 3,
                    p: 1.5,
                    "&:hover": {
                      background: "#e2e8f0"
                    }
                  }}
                >
                  {q}
                </Button>
              ))}
            </Stack>

          </CardContent>
        </Card>

      </Stack>
    </Box>
  );
};

export default AIAdvisor;