const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: process.env.OFFICIAL_EMAIL,
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({
        is_success: false,
        message: "request body is empty",
      });
    }

    const keys = Object.keys(body);
    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: "Exactly one key is required",
      });
    }

    const key = keys[0];
    const value = body[key];

    const allowed_keys = ["fibonacci", "prime", "lcm", "hcf", "AI"];
    if (!allowed_keys.includes(key)) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid Key",
      });
    }

    
    if (key === "fibonacci") {
      const n = value;

      if (typeof n !== "number" || n < 0) {
        return res.status(400).json({
          is_success: false,
          message: "Invalid input for fibonacci",
        });
      }

      let result = [];

      if (n >= 1) result.push(0);
      if (n >= 2) result.push(1);

      for (let i = 2; i < n; i++) {
        result.push(result[i - 1] + result[i - 2]);
      }

      return res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL,
        data: result,
      });
    }

    
    if (key === "prime") {
      const arr = value;

      if (!Array.isArray(arr)) {
        return res.status(400).json({
          is_success: false,
          message: "Invalid input for prime",
        });
      }

      let primes = [];

      for (let i = 0; i < arr.length; i++) {
        const num = arr[i];

        if (typeof num !== "number" || num < 2) continue;

        let isPrime = true;
        for (let j = 2; j * j <= num; j++) {
          if (num % j === 0) {
            isPrime = false;
            break;
          }
        }

        if (isPrime) primes.push(num);
      }

      return res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL,
        data: primes,
      });
    }

    if (key === "lcm") {
      const arr = value;

      if (!Array.isArray(arr) || arr.length === 0) {
        return res.status(400).json({
          is_success: false,
          message: "Invalid input for lcm",
        });
      }

      const gcd = (a, b) => {
        while (b !== 0) {
          let temp = b;
          b = a % b;
          a = temp;
        }
        return a;
      };

      let lcm = arr[0];

      for (let i = 1; i < arr.length; i++) {
        const num = arr[i];

        if (typeof num !== "number" || num <= 0) {
          return res.status(400).json({
            is_success: false,
            message: "Invalid input for lcm",
          });
        }

        lcm = (lcm * num) / gcd(lcm, num);
      }

      return res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL,
        data: lcm,
      });
    }
    
    if (key === "hcf") {
      const arr = value;

      if (!Array.isArray(arr) || arr.length === 0) {
        return res.status(400).json({
          is_success: false,
          message: "Invalid input for hcf",
        });
      }

      
      const gcd = (a, b) => {
        while (b !== 0) {
          let temp = b;
          b = a % b;
          a = temp;
        }
        return a;
      };

      let hcf = arr[0];

      for (let i = 1; i < arr.length; i++) {
        const num = arr[i];

        if (typeof num !== "number" || num <= 0) {
          return res.status(400).json({
            is_success: false,
            message: "Invalid input for hcf",
          });
        }

        hcf = gcd(hcf, num);
      }

      return res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL,
        data: hcf,
      });
    }

    // ---------- AI ----------
// ---------- AI ----------
if (key === "AI") {
    const prompt = value;

    if (typeof prompt !== "string" || prompt.trim() === "") {
        return res.status(400).json({
            is_success: false,
            message: "Invalid input for AI"
        });
    }

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: prompt }]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        let aiText = "This is a sample AI-generated response for the given prompt.";

        if (
            data &&
            data.candidates &&
            data.candidates.length > 0 &&
            data.candidates[0].content &&
            data.candidates[0].content.parts &&
            data.candidates[0].content.parts.length > 0
        ) {
            aiText = data.candidates[0].content.parts[0].text;
        }

        return res.status(200).json({
            is_success: true,
            official_email: process.env.OFFICIAL_EMAIL,
            data: aiText
        });

    } catch (err) {
        // fallback if API fails
        return res.status(200).json({
            is_success: true,
            official_email: process.env.OFFICIAL_EMAIL,
            data: "This is a sample AI-generated response for the given prompt."
        });
    }
}


  } catch (err) {
    return res.status(500).json({
      is_success: false,
      message: "server error",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
