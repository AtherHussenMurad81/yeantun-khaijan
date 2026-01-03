export const feedBack = [
  {
    id: 1,
    message: "খাবার খুব মজার  ছিল",
  },
  {
    id: 2,
    message: "ব্যবহার ভালো করো",
  },
  {
    id: 3,
    message: "আজকে বেশ ঠান্ডা",
  },
];

//any crud operation
export async function GET(request) {
  return Response.json({
    status: 200,
    message: "Yahoo. API Created",
  });
}
