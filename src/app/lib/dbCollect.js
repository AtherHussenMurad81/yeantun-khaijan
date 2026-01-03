const { MongoClient, ServerApiVersion } = require("mongodb");
const uri = process.env.URI;
// const uri ="mongodb+srv://Yeantun-Khaijan:GP6SmcJYzZ6PpoxF@cluster0.dfrdec8.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

export const connect = (collection) => {
  const database = process.env.DB_NAME;
  //   const database = "feedbackDB";
  return client.db(database).collection(collection);
};
