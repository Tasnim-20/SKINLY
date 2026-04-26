import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// endpoint
app.post("/api/profile", (req, res) => {
  const { age, skinType, concerns } = req.body;

  console.log("Received profile:", { age, skinType, concerns });

  // For now just return mock response
  res.json({
    message: "Profile received successfully",
    data: { age, skinType, concerns },
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});