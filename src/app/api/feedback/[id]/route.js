// import { feedBack } from "../../route";

import { connect } from "@/app/lib/dbCollect";
import { ObjectId } from "mongodb";

const feedBackCollection = connect("feedbacks");

export async function DELETE(request, { params }) {
  const { id } = await params;

  if (id.length != 24) {
    return Response.json({
      status: 400,
      message: "Send Correct _id",
    });
  }
  const query = { _id: new ObjectId(id) };

  const result = await feedBackCollection.deleteOne(query);
  // const singleFeedBack = feedBack.find((fd) => fd.id == id) || {};

  return Response.json(result);
}
export async function GET(request, { params }) {
  const { id } = await params;

  if (id.length != 24) {
    return Response.json({
      status: 400,
      message: "Send Correct _id",
    });
  }
  const query = { _id: new ObjectId(id) };

  const result = await feedBackCollection.findOne(query);
  // const singleFeedBack = feedBack.find((fd) => fd.id == id) || {};

  return Response.json(result);
}
export async function PATCH(request, { params }) {
  const { id } = await params;
  // console.log(id);
  const { message } = await request.json();
  // console.log(message);
  if (id.length != 24) {
    return Response.json({
      status: 400,
      message: "Send Correct _id",
    });
  }
  if (!message || typeof message !== "string") {
    return Response.json({
      status: 400,
      message: "Please send a message",
    });
  }
  const query = { _id: new ObjectId(id) };
  const newData = {
    $set: {
      message,
    },
  };

  const result = await feedBackCollection.updateOne(query, newData);
  // const singleFeedBack = feedBack.find((fd) => fd.id == id) || {};

  return Response.json(result);
}
