"use client";
import { useRouter } from "next/navigation";
import React from "react";

const FeedbackForm = () => {
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const message = e.target.message.value;
    // alert(message);
    const res = await fetch(`${process.env.NEXT_PUBLIC_server}/api/feedback/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });
    const data = await res.json();
    if (data.insertedId) {
      alert("Found");
      router.push("/feedback");
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit} className="space-x-5 text-center">
        <textarea
          className="w-xl border border-dashed p-3"
          name="message"
          cols="30"
          rows="30"
          required
        ></textarea>{" "}
        <hr />
        <button className="btn mt-3">Add Feedback</button>
      </form>
    </div>
  );
};

export default FeedbackForm;
