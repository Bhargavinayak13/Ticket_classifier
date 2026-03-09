import { useState } from "react";

const TicketForm = ({ onSubmit, isLoading }) => {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (!text.trim()) return;
    onSubmit(text);
    setText("");
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-3">
        Submit a Support Ticket
      </h2>
      <textarea
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Describe your problem here... e.g. My payment failed twice and I was still charged."
        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none mb-3"
      />
      <button
        onClick={handleSubmit}
        disabled={isLoading || !text.trim()}
        className={`w-full py-3 rounded-xl text-white font-semibold text-sm transition-all ${
          isLoading || !text.trim()
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {isLoading ? "Classifying with AI..." : "Submit & Classify"}
      </button>
    </div>
  );
};

export default TicketForm;