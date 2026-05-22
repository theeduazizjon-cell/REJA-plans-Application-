const http = require("http");
const mongodb = require("mongodb"); // OBJECT

let db;
const connectionString ="mongodb+srv://Alex:pJrpJ45F4pqBSQpc@cluster0.p4tpq0z.mongodb.net/?appName=Cluster0";

// TCP (doimiy boglanish) vs HTTP (1marttalik request)
mongodb.connect(
  connectionString,
  { useNewUrlParser: true, useUnifiedTopology: true },
  // callback boglanish
  (err, client) => {
    if (err) console.log("ERROR on connection MongoDB", err);
    else {
      console.log("MongoDB connection succeed");
      module.exports = client; //OBJECT

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;
      server.listen(PORT, function () {
        console.log(
          `The server running successfully on port: ${PORT}, http://localhost:${PORT}`,
        );
      });
    }
  },
);