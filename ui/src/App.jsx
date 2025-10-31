import { useState } from "react";
import ChatRoom from "../components/ChatRoom";

function App() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [joined, setJoined] = useState(false);

  const joinRoom = () => {
    if (username.trim() && room.trim()) setJoined(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#4e54c8] via-[#8f94fb] to-[#a29bfe] p-6 relative overflow-hidden text-white">
      <div className="absolute top-10 left-10 w-72 h-72 bg-pink-400/20 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-400/20 blur-3xl rounded-full animate-pulse"></div>

      {!joined ? (
        <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-10 w-full max-w-md transition-all duration-500 hover:scale-[1.02]">
          <h2 className="text-4xl font-extrabold text-center mb-8 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent drop-shadow-lg">
            💬 Join a Chat Room
          </h2>

          <div className="space-y-6">
            <div>
              <label className="text-sm text-white/80 block mb-2">
                Username
              </label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white/25 transition-all"
              />
            </div>

            <div>
              <label className="text-sm text-white/80 block mb-2">
                Room ID
              </label>
              <input
                type="text"
                placeholder="Enter room ID"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white/25 transition-all"
              />
            </div>

            <button
              onClick={joinRoom}
              className="w-full py-3 mt-4 rounded-xl font-semibold text-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-indigo-500/30"
            >
              Join Room
            </button>
          </div>

          <p className="text-center text-sm text-white/70 mt-8">
            Use the same room ID as your friends to chat together ✨
          </p>
        </div>
      ) : (
        <ChatRoom room={room} username={username} />
      )}
    </div>
  );
}

export default App;
