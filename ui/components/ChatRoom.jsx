import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3001", { transports: ["websocket"] });

export default function ChatRoom({ username, room }) {
  const [message, setMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const [typingUser, setTypingUser] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    socket.emit("join_room", room);

    const handleReceive = (data) => {
      setMessageList((prev) => [...prev, data]);
    };

    const handleTyping = (user) => {
      if (user !== username) {
        setTypingUser(`${user} is typing...`);
        setTimeout(() => setTypingUser(""), 1500);
      }
    };

    socket.on("receive_message", handleReceive);
    socket.on("user_typing", handleTyping);

    return () => {
      socket.off("receive_message", handleReceive);
      socket.off("user_typing", handleTyping);
    };
  }, [room, username]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messageList]);

  const sendMessage = () => {
    if (message.trim() === "") return;
    const timestamp = new Date();
    const data = {
      room,
      username,
      message,
      time: timestamp.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    socket.emit("send_message", data);
    setMessageList((prev) => [...prev, data]);
    setMessage("");
  };

  return (
    <div className="flex flex-col h-[80vh] relative z-999 bg-[#f4f5f7] text-gray-800">
      <header className="p-4 bg-white shadow-md border-b flex justify-between items-center">
        <h1 className="font-semibold text-lg">
          Chat Room: <span className="text-purple-600">{room}</span>
        </h1>
        <span className="text-sm text-gray-500">Logged in as: {username}</span>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messageList.map((msg, i) => {
          const isOwn = msg.username === username;
          return (
            <div
              key={i}
              className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[70%] px-4 py-2 rounded-2xl shadow-sm transition-all duration-200 ${
                  isOwn
                    ? "bg-purple-600 text-white rounded-br-none"
                    : "bg-white border rounded-bl-none"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-semibold opacity-80">
                    {msg.username}
                  </p>
                  <p className="text-[11px] opacity-60 ml-2">{msg.time}</p>
                </div>
                <p className="text-[15px] leading-snug break-words">
                  {msg.message}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      {typingUser && (
        <p className="text-center text-sm italic text-gray-500 mb-2">
          {typingUser}
        </p>
      )}

      <div className="p-4 bg-white border-t flex items-center gap-3">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            socket.emit("typing", { username, room });
          }}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={sendMessage}
          className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium transition-all duration-200"
        >
          Send
        </button>
      </div>
    </div>
  );
}

ChatRoom.propTypes = {
  username: PropTypes.string.isRequired,
  room: PropTypes.string.isRequired,
};
