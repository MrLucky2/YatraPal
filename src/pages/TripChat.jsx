import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function TripChat() {
  const { id } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    socket.emit("joinRoom", id);

    socket.on("receiveMessage", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => socket.off("receiveMessage");
  }, [id]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const messageData = { type: "text", user: "You", text: newMessage };
    socket.emit("sendMessage", { roomId: id, message: messageData });
    setNewMessage("");
  };

  const createPoll = () => {
    const pollData = {
      type: "poll",
      question: "Preferred stay option?",
      options: [
        { text: "Hotel", votes: 0 },
        { text: "Homestay", votes: 0 }
      ]
    };

    socket.emit("sendMessage", { roomId: id, message: pollData });
  };

  const vote = (msgIndex, optionIndex) => {
    const updatedMessages = [...messages];
    updatedMessages[msgIndex].options[optionIndex].votes += 1;
    setMessages(updatedMessages);
  };

  const shareImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageURL = URL.createObjectURL(file);

    socket.emit("sendMessage", {
      roomId: id,
      message: { type: "image", user: "You", url: imageURL }
    });
  };

  const shareLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;

      socket.emit("sendMessage", {
        roomId: id,
        message: {
          type: "location",
          user: "You",
          lat: latitude,
          lng: longitude
        }
      });
    });
  };

  return (
    <div className="chat-container">
      <h2>Trip Group Chat</h2>

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className="chat-bubble">
            {msg.type === "text" && (
              <p><strong>{msg.user}:</strong> {msg.text}</p>
            )}

            {msg.type === "image" && (
              <div>
                <strong>{msg.user}:</strong>
                <br />
                <img src={msg.url} alt="shared" style={{ maxWidth: "200px", borderRadius: "8px" }} />
              </div>
            )}

            {msg.type === "location" && (
              <div>
                <strong>{msg.user} shared location:</strong>
                <iframe
                  title="map"
                  width="200"
                  height="150"
                  style={{ borderRadius: "8px" }}
                  src={`https://www.google.com/maps?q=${msg.lat},${msg.lng}&output=embed`}
                ></iframe>
              </div>
            )}

            {msg.type === "poll" && (
              <div>
                <p><strong>📊 Poll:</strong> {msg.question}</p>
                {msg.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => vote(index, i)}
                    style={{ margin: "5px", padding: "6px 10px" }}
                  >
                    {opt.text} ({opt.votes})
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="chat-input-area">
        <input
          type="text"
          placeholder="Type your message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
        <button onClick={createPoll} style={{ marginLeft: "5px" }}>Poll</button>

        <label style={{ marginLeft: "5px", cursor: "pointer" }}>
          📸
          <input type="file" accept="image/*" hidden onChange={shareImage} />
        </label>

        <button onClick={shareLocation} style={{ marginLeft: "5px" }}>📍</button>
      </div>
    </div>
  );
}
