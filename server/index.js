import express from "express";
import multerHandler from "./lib/upload-file.js";
import { rejoinImages, splitImage } from "./controllers/index.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "*",
  })
);

app.use(express.json({}));

app.post("/split", multerHandler.single("image"), splitImage);
app.post("/join", multerHandler.array("images"), rejoinImages);

app.listen(3000, () => {
  console.log("App is listening on port 3000");
});
