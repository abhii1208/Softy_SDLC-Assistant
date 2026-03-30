import { useState } from "react";

const ChatPanel = ({ history = [], onSend, disabled }) => {
  const [message, setMessage] = useState("");

  const handleSend = async () => {
    if (!message.trim()) {
      return;
    }
    await onSend(message);
    setMessage("");
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
      <h3 className="text-lg font-semibold text-slate-900">Clarification Assistant</h3>
      <div className="mt-4 max-h-72 space-y-3 overflow-auto">
        {history.length === 0 ? (
          <p className="text-sm text-slate-500">Ask the AI to clarify assumptions or missing requirements.</p>
        ) : null}
        {history.map((item, index) => (
          <div
            key={`${item.role}-${index}`}
            className={`rounded-2xl px-4 py-3 text-sm ${
              item.role === "assistant"
                ? "bg-brand-50 text-brand-900"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {item.content}
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-3">
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask for clarification..."
          className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={disabled}
          className="rounded-full bg-brand-600 px-5 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatPanel;
