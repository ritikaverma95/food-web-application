import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use(express.json());

app.get("/api/menu/:resID", async (req, res) => {
  const { resID } = req.params;
  try {
    const response = await fetch(
      `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId=${resID}&catalog_qa=undefined&submitAction=ENTER`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0 Safari/537.36",
          Accept: "application/json",
        },
      }
    );

    const text = await response.text();
    if (!text) return res.status(500).json({ error: "Empty response from Swiggy API" });

    let json;
    try {
      json = JSON.parse(text);
    } catch {
      return res.status(500).json({ error: "Invalid JSON from Swiggy API" });
    }

    res.json({ data: json, error: null });
  } catch {
    res.status(500).json({ error: "Failed to fetch menu", data: null });
  }
});



// server/server.js
/*import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 5000;

// Allow requests from React frontend
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/api/instamart", async (req, res) => {
  try {
    const response = await fetch(
      "https://www.swiggy.com/api/instamart/checkout/v2/cart?pageType=INSTAMART_HOME",
      {
        headers: {
          "User-Agent": "Mozilla/5.0", // Some APIs block requests without UA
          "Accept": "application/json",
        },
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({ error: "Swiggy API request failed" });
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch Instamart data" });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
*/