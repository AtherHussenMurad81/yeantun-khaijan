"use client";

import { format } from "date-fns";
import { useState } from "react";

const FeedbackCard = ({ feedback, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState(feedback.message);

  const formattedDate = format(new Date(feedback.date), "dd MMM yyyy, hh:mm a");

  return (
    <div className="border mt-2 rounded-xl p-4 shadow-sm bg-white space-y-3">
      {isEditing ? (
        <textarea
          className="w-full border rounded-lg p-2"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      ) : (
        <p className="text-gray-800">{feedback.message}</p>
      )}

      <p className="text-sm text-gray-500">📅 {formattedDate}</p>

      <div className="flex gap-3">
        {isEditing ? (
          <button
            onClick={() => {
              onUpdate(feedback._id, message);
              setIsEditing(false);
            }}
            className="px-4 py-1 rounded-lg bg-green-600 text-white"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-1 rounded-lg bg-blue-600 text-white"
          >
            Update
          </button>
        )}

        <button
          onClick={() => onDelete(feedback._id)}
          className="px-4 py-1 rounded-lg bg-red-600 text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default FeedbackCard;
