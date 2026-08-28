import {
  AttachFile as AttachFileIcon,
  Send as SendIcon,
} from "@mui/icons-material";
import {
  Box,
  CircularProgress,
  IconButton,
  Stack,
  TextField,
} from "@mui/material";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useMemo,
} from "react";
import { useDispatch } from "react-redux";
import FileMenu from "../components/dialogs/FileMenu";
import AppLayout from "../components/layout/AppLayout";
import MessageComponent from "../components/shared/MessageComponent";
import { server } from "../constants/config";
import {
  NEW_MESSAGE,
  MESSAGE_DELIVERED,
  MESSAGE_READ,
} from "../constants/events";
import { useSocketEvents } from "../hooks/hook";
import { setIsFileMenu } from "../redux/reducers/misc";
import { removeNewMessagesAlert } from "../redux/reducers/chat";
import { getSocket } from "../socket";

// Helper to extract sender ID regardless of whether sender is an object or string
const getSenderId = (sender) => {
  if (!sender) return null;
  if (typeof sender === "object") return sender._id || sender.id;
  return sender;
};

const fetchChatDetails = async (chatId) => {
  const { data } = await axios.get(
    `${server}/api/v1/chat/${chatId}?populate=true`,
    { withCredentials: true },
  );
  return data;
};

const fetchMessages = async (chatId, page) => {
  const { data } = await axios.get(
    `${server}/api/v1/chat/message/${chatId}?page=${page}`,
    { withCredentials: true },
  );
  return data;
};

const Chat = ({ chatId, user }) => {
  const containerRef = useRef(null);
  const bottomRef = useRef(null);
  const dispatch = useDispatch();
  const socket = getSocket();
  const queryClient = useQueryClient();

  const [message, setMessage] = useState("");
  const [page, setPage] = useState(1);
  const [fileMenuAnchor, setFileMenuAnchor] = useState(null);

  const currentUserId = useMemo(() => user?._id || user?.id, [user]);

  // Clear popup notification badge for this chat immediately when opened
  useEffect(() => {
    setPage(1);
    setMessage("");
    if (chatId) {
      dispatch(removeNewMessagesAlert(chatId));
    }
  }, [chatId, dispatch]);

  const { data: chatDetailsData, isLoading: isDetailsLoading } = useQuery({
    queryKey: ["chatDetails", chatId],
    queryFn: () => fetchChatDetails(chatId),
    enabled: !!chatId,
    staleTime: 1000 * 60 * 5,
  });

  // Always fetch fresh messages from backend when mounting/switching chats
  const { data: messagesData, isLoading: isMessagesLoading } = useQuery({
    queryKey: ["messages", chatId, page],
    queryFn: () => fetchMessages(chatId, page),
    enabled: !!chatId,
    staleTime: 0,
    refetchOnMount: "always",
  });

  const messages = messagesData?.messages || [];

  const memberIds = useMemo(() => {
    const rawMembers = chatDetailsData?.chat?.members || [];
    return rawMembers.map((m) => (typeof m === "object" ? m._id || m.id : m));
  }, [chatDetailsData]);

  const handleFileOpen = (e) => {
    dispatch(setIsFileMenu(true));
    setFileMenuAnchor(e.currentTarget);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const messageText = message;
    setMessage("");

    const tempId = `temp-${Date.now()}`;
    const optimisticMessage = {
      _id: tempId,
      content: messageText,
      sender: {
        _id: currentUserId,
        name: user?.name,
      },
      chat: chatId,
      createdAt: new Date().toISOString(),
      status: "sent",
    };

    queryClient.setQueryData(["messages", chatId, page], (oldData) => {
      if (!oldData) return { messages: [optimisticMessage] };
      return {
        ...oldData,
        messages: [...(oldData.messages || []), optimisticMessage],
      };
    });

    socket.emit(NEW_MESSAGE, {
      chatId,
      members: memberIds,
      message: messageText,
    });
  };

  // Automatically mark messages as read when viewing the chat tab
  useEffect(() => {
    if (!chatId || !messages.length || !memberIds.length || !currentUserId)
      return;

    const markUnreadAsRead = () => {
      if (document.visibilityState !== "visible") return;

      const unreadMessages = messages.filter((msg) => {
        const senderId = getSenderId(msg.sender);
        return (
          String(senderId) !== String(currentUserId) && msg.status !== "read"
        );
      });

      unreadMessages.forEach((msg) => {
        socket.emit(MESSAGE_READ, {
          messageId: msg._id,
          chatId,
          members: memberIds,
        });
      });
    };

    markUnreadAsRead();

    window.addEventListener("focus", markUnreadAsRead);
    document.addEventListener("visibilitychange", markUnreadAsRead);

    return () => {
      window.removeEventListener("focus", markUnreadAsRead);
      document.removeEventListener("visibilitychange", markUnreadAsRead);
    };
  }, [messages, socket, chatId, currentUserId, memberIds]);

  const newMessageHandler = useCallback(
    (data) => {
      if (String(data.chatId) !== String(chatId)) return;

      queryClient.setQueryData(["messages", chatId, page], (oldData) => {
        if (!oldData) return { messages: [data.message] };

        const currentList = oldData.messages || [];

        const filteredList = currentList.filter((m) => {
          if (typeof m._id === "string" && m._id.startsWith("temp-")) {
            return m.content !== data.message.content;
          }
          return String(m._id) !== String(data.message._id);
        });

        return {
          ...oldData,
          messages: [...filteredList, data.message],
        };
      });

      const senderId = getSenderId(data.message.sender);
      const isSender = String(senderId) === String(currentUserId);

      if (!isSender) {
        if (document.visibilityState === "visible") {
          socket.emit(MESSAGE_READ, {
            messageId: data.message._id,
            chatId,
            members: memberIds,
          });
        } else {
          socket.emit(MESSAGE_DELIVERED, {
            messageId: data.message._id,
            chatId,
            members: memberIds,
          });
        }
      }
    },
    [chatId, page, queryClient, socket, currentUserId, memberIds],
  );

  const messageStatusHandler = useCallback(
    ({ messageId, status }) => {
      queryClient.setQueryData(["messages", chatId, page], (oldData) => {
        if (!oldData || !oldData.messages) return oldData;

        const updatedMessages = oldData.messages.map((msg) =>
          msg._id === messageId ? { ...msg, status } : msg,
        );

        return { ...oldData, messages: updatedMessages };
      });
    },
    [chatId, page, queryClient],
  );

  const eventHandlers = {
    [NEW_MESSAGE]: newMessageHandler,
    [MESSAGE_DELIVERED]: (data) =>
      messageStatusHandler({ messageId: data.messageId, status: "delivered" }),
    [MESSAGE_READ]: (data) =>
      messageStatusHandler({ messageId: data.messageId, status: "read" }),
  };

  useSocketEvents(socket, eventHandlers);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (isDetailsLoading || isMessagesLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
        bgcolor: "#F8FAFC",
      }}
    >
      <Stack
        ref={containerRef}
        sx={{
          flexGrow: 1,
          padding: "1.2rem",
          overflowY: "auto",
          overflowX: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {messages.map((i) => (
          <MessageComponent key={i._id} message={i} user={user} />
        ))}
        <div ref={bottomRef} />
      </Stack>

      <Box
        component="form"
        onSubmit={submitHandler}
        sx={{
          height: "4.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          padding: "0 1.2rem",
          bgcolor: "#FFFFFF",
          borderTop: "1px solid #E2E8F0",
          flexShrink: 0,
        }}
      >
        <IconButton
          onClick={handleFileOpen}
          sx={{
            color: "#64748B",
            bgcolor: "#F1F5F9",
            "&:hover": { bgcolor: "#E2E8F0", color: "#4F46E5" },
          }}
        >
          <AttachFileIcon />
        </IconButton>

        <TextField
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          variant="outlined"
          size="small"
          fullWidth
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "2rem",
              bgcolor: "#F8FAFC",
              paddingRight: "0.5rem",
            },
          }}
        />

        <IconButton
          type="submit"
          sx={{
            bgcolor: "#4F46E5",
            color: "#ffffff",
            padding: "0.6rem",
            "&:hover": { bgcolor: "#4338CA" },
          }}
        >
          <SendIcon sx={{ fontSize: "1.2rem" }} />
        </IconButton>
      </Box>

      <FileMenu anchorE1={fileMenuAnchor} chatId={chatId} />
    </Box>
  );
};

export default AppLayout()(Chat);
