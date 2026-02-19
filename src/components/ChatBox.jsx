
export default function ChatBox() {
  return (
    <div className="chat-box">
      <div className="messages">
        <p><b>Amit:</b> Hi everyone!</p>
        <p><b>Riya:</b> Excited for the trip!</p>
      </div>
      <input type="text" placeholder="Type message..." />
      <button>Send</button>
    </div>
  );
}
