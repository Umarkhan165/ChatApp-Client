import { Stack } from "@mui/material";
import React from "react";
import ChatItem from "../shared/ChatItem";

const ChatList = ({
  w = "100%",
  chats = [],
  chatId,
  onlineUsers = [],
  newMessagesAlert = [{ chatId, count: 0 }],
  handleDeleteChat,
}) => {
  return (
    <Stack
      width={w}
      direction={"column"}
      sx={{
        overflowX: "hidden",
        overflowY: "auto",
        height: "100%",
        padding: "0.5rem 0",
      }}
    >
      {chats?.map((data, index) => {
        const { avatar, name, _id, groupChat, members } = data;

        const newMessageAlert = newMessagesAlert.find(
          (item) => item.chatId === _id,
        );

        const isOnline = members?.some((member) =>
          onlineUsers.includes(member),
        );

        return (
          <ChatItem
            index={index}
            newMessageAlert={newMessageAlert}
            isOnline={isOnline}
            avatar={avatar}
            name={name}
            _id={_id}
            key={_id}
            groupChat={groupChat}
            sameSender={chatId === _id}
            handleDeleteChat={handleDeleteChat}
          />
        );
      })}
    </Stack>
  );
};

export default ChatList;
