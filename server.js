import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

// Parse dates without an explicit timezone as UTC, whatever the machine timezone is
process.env.TZ = "UTC";

function toTimestamp(dateParam) {
  let date;

  if (dateParam === undefined || dateParam === "") {
    date = new Date();
  } else if (/^-?\d+$/.test(dateParam)) {
    // A string of digits is treated as a Unix timestamp in milliseconds
    date = new Date(Number(dateParam));
  } else {
    date = new Date(dateParam);
  }

  if (isNaN(date.getTime())) {
    return { error: "Invalid Date" };
  }

  return { unix: date.getTime(), utc: date.toUTCString() };
}

app.get("/api", (req, res) => {
  res.json(toTimestamp());
});

app.get("/api/:date", (req, res) => {
  res.json(toTimestamp(req.params.date));
});

// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
