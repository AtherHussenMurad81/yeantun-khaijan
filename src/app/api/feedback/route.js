import { connect } from "@/app/lib/dbCollect";
import { revalidatePath } from "next/cache";
// import { feedBack } from "../route";
const feedBackCollection = connect("feedbacks");
export async function GET(request) {
  const result = await feedBackCollection.find().toArray();

  return Response.json(result);
}

export async function POST(request) {
  const { message } = await request.json();
  const newFeedBack = { message, date: new Date().toISOString() };
  // feedBack.push(newFeedBack);

  const result = await feedBackCollection.insertOne(newFeedBack);

  revalidatePath("/feedback");

  return Response.json(result);
}
