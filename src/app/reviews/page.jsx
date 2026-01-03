import React from "react";
import ReviewsPage from "./ReviewsPage";
export const metadata = {
  //   title: "All Reviews",
  title: {
    absolute: "Satisfies User",
  },
};
const AddReviews = () => {
  return (
    <div>
      <ReviewsPage></ReviewsPage>
    </div>
  );
};

export default AddReviews;
