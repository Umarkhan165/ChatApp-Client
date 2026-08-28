import { ListItemText, Menu, MenuItem } from "@mui/material";
import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setIsFileMenu, setUploadingLoader } from "../../redux/reducers/misc";
import {
  AudioFile as AudioFileIcon,
  Image as ImageIcon,
  UploadFile as UploadFileIcon,
  VideoFile as VideoFileIcon,
} from "@mui/icons-material";
import toast from "react-hot-toast";
import { useSendAttachmentsMutation } from "../../redux/api/api";

const FileMenu = ({ anchorE1, chatId }) => {
  const { isFileMenu } = useSelector((state) => state.misc);
  const dispatch = useDispatch();

  const imageRef = useRef(null);
  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const fileRef = useRef(null);

  const [sendAttachments] = useSendAttachmentsMutation();

  const closeFileMenu = () => dispatch(setIsFileMenu(false));

  const selectImage = () => imageRef.current?.click();
  const selectAudio = () => audioRef.current?.click();
  const selectVideo = () => videoRef.current?.click();
  const selectFile = () => fileRef.current?.click();

  const fileChangeHandler = async (e, key) => {
    const files = Array.from(e.target.files);
    if (files.length <= 0) return;
    if (files.length > 5)
      return toast.error(`You can only send 5 ${key} at a time`);

    dispatch(setUploadingLoader(true));
    const toastId = toast.loading(`Sending ${key}...`);
    closeFileMenu();

    try {
      const myForm = new FormData();
      myForm.append("chatId", chatId);
      files.forEach((file) => myForm.append("files", file));

      const res = await sendAttachments(myForm);

      if (res.data) toast.success(`${key} sent successfully`, { id: toastId });
      else toast.error(`Failed to send ${key}`, { id: toastId });
    } catch (error) {
      toast.error(error?.message || "Something went wrong", { id: toastId });
    } finally {
      dispatch(setUploadingLoader(false));
    }
  };

  return (
    <Menu
      anchorEl={anchorE1}
      open={isFileMenu}
      onClose={closeFileMenu}
      PaperProps={{
        sx: {
          width: "12rem",
          borderRadius: "14px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
          mt: 1,
        },
      }}
    >
      <MenuItem onClick={selectImage} sx={{ py: 1.2, gap: "0.8rem" }}>
        <ImageIcon sx={{ color: "#4F46E5" }} />
        <ListItemText
          primary="Image"
          disableTypography
          sx={{ fontWeight: 600, fontSize: "0.9rem" }}
        />
        <input
          type="file"
          multiple
          accept="image/png, image/jpeg, image/gif"
          style={{ display: "none" }}
          onChange={(e) => fileChangeHandler(e, "Images")}
          ref={imageRef}
        />
      </MenuItem>

      <MenuItem onClick={selectAudio} sx={{ py: 1.2, gap: "0.8rem" }}>
        <AudioFileIcon sx={{ color: "#EC4899" }} />
        <ListItemText
          primary="Audio"
          disableTypography
          sx={{ fontWeight: 600, fontSize: "0.9rem" }}
        />
        <input
          type="file"
          multiple
          accept="audio/mpeg, audio/wav"
          style={{ display: "none" }}
          onChange={(e) => fileChangeHandler(e, "Audios")}
          ref={audioRef}
        />
      </MenuItem>

      <MenuItem onClick={selectVideo} sx={{ py: 1.2, gap: "0.8rem" }}>
        <VideoFileIcon sx={{ color: "#10B981" }} />
        <ListItemText
          primary="Video"
          disableTypography
          sx={{ fontWeight: 600, fontSize: "0.9rem" }}
        />
        <input
          type="file"
          multiple
          accept="video/mp4, video/webm, video/ogg"
          style={{ display: "none" }}
          onChange={(e) => fileChangeHandler(e, "Videos")}
          ref={videoRef}
        />
      </MenuItem>

      <MenuItem onClick={selectFile} sx={{ py: 1.2, gap: "0.8rem" }}>
        <UploadFileIcon sx={{ color: "#F59E0B" }} />
        <ListItemText
          primary="File"
          disableTypography
          sx={{ fontWeight: 600, fontSize: "0.9rem" }}
        />
        <input
          type="file"
          multiple
          accept="*"
          style={{ display: "none" }}
          onChange={(e) => fileChangeHandler(e, "Files")}
          ref={fileRef}
        />
      </MenuItem>
    </Menu>
  );
};

export default FileMenu;
