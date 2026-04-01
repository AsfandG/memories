import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

app.listen(5000, () => {
  console.log(`Server running on http://localhost:5000`);
});
