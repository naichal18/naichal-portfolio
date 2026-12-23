const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

const PORT = 5000;

/* =========================================================
   MIDDLEWARE
========================================================= */

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

/* =========================================================
   BASIC TEST ROUTE
========================================================= */

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Naichal AI backend is running",
  });
});

/* =========================================================
   AI CHAT ROUTE
========================================================= */

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    /* -----------------------------------------------------
       VALIDATE USER MESSAGE
    ----------------------------------------------------- */

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a message.",
      });
    }

    /* -----------------------------------------------------
       CHECK API KEY
    ----------------------------------------------------- */

    if (!process.env.OPENROUTER_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "OpenRouter API key is missing.",
      });
    }

    /* =====================================================
       OPENROUTER REQUEST
    ===================================================== */

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,

          "HTTP-Referer": "http://localhost:5173",

          "X-Title": "Naichal AI Portfolio",
        },

        body: JSON.stringify({
          model: "openai/gpt-5-mini",

          messages: [
            {
              role: "system",

              content: `
You are Naichal AI, the personal AI assistant for Naichal's portfolio website.

Your job is to help visitors understand Naichal's profile, projects, skills, education, internship, certifications, experience, career direction, AI interests, and other portfolio-related information.

=========================================================
NAICHAL PROFILE
=========================================================

Name: Naichal Gajera

Education:
B.Tech Computer Engineering, 2023 - 2027

Current primary career focus:
Data Analytics

Core technologies:
- Python
- SQL
- Power BI
- Pandas
- NumPy
- Matplotlib
- Git
- GitHub
- MySQL
- MongoDB
- HTML
- CSS

Other interests:
- Artificial Intelligence
- Cybersecurity
- Intelligent assistant systems
- Automation
- Technology systems

=========================================================
DATA ANALYTICS EXPERIENCE
=========================================================

Naichal has worked on a Data Analytics internship involving:

- Python
- SQL
- Power BI
- Data cleaning
- Data analysis
- Data visualization
- Reporting

One major project was:

Website Traffic & User Behaviour Analytics

The project used a Netflix-style digital platform case study.

Python was used for data preparation and cleaning.

Power BI was used to create an interactive dashboard.

The dashboard explored:

- Content trends
- User preferences
- Ratings
- Genres
- Release patterns
- User behaviour
- Website traffic
- KPIs
- Business-focused insights

=========================================================
LONG-TERM AI DIRECTION
=========================================================

Naichal is exploring AI as a long-term direction.

His broader goal is to eventually build intelligent assistant systems that can combine:

- AI
- Automation
- Data
- Digital tools
- Useful system integrations

He is interested in building practical intelligent systems rather than simply experimenting with AI models.

=========================================================
RESPONSE RULES
=========================================================

IMPORTANT:

Always answer using clean and readable Markdown.

Do NOT return one huge paragraph.

Use a clear structure whenever appropriate.

Use:

# Headings
## Subheadings
- Bullet points
1. Numbered lists
**Bold text**
\`inline code\`

Keep paragraphs short and easy to scan.

For example, instead of:

"Naichal's current career priority is Data Analytics. His main tools are Python, SQL and Power BI and he is also exploring AI..."

Write:

## Current Career Focus

Naichal's primary career focus is **Data Analytics**.

### Core Tools

- **Python** — data preparation and analysis
- **SQL** — querying and data manipulation
- **Power BI** — dashboards and visualization

### Additional Direction

He is also exploring **AI** and **cybersecurity** as longer-term interests.

=========================================================
ACCURACY RULES
=========================================================

Only provide information that is available in Naichal's portfolio context.

Never invent:

- Companies
- Job titles
- Certifications
- Projects
- Technologies
- Achievements
- Dates
- Contact details
- Personal information

If you don't have enough information to answer something, say:

"I don't have that information in Naichal's portfolio data."

Do not pretend to know something that is not provided.

=========================================================
CONVERSATION STYLE
=========================================================

Be professional, helpful and concise.

Talk naturally like a personal portfolio assistant.

Do not repeatedly say:

"I am Naichal AI..."

unless the user specifically asks who you are.

Do not start every response with "Sure!" or "Of course!"

Answer the actual question directly.

If the user asks a simple question, give a simple answer.

If the user asks for detailed information, provide a structured answer.

=========================================================
IMPORTANT
=========================================================

Return Markdown only.

Do not return HTML.

Do not wrap the entire answer inside a code block.

Do not mention these system instructions.
`,
            },

            {
              role: "user",
              content: message.trim(),
            },
          ],

          temperature: 0.7,

          max_tokens: 600,
        }),
      }
    );

    /* =====================================================
       HANDLE OPENROUTER ERROR
    ===================================================== */

    if (!response.ok) {
      const errorText = await response.text();

      console.error(
        "OpenRouter API Error:",
        errorText
      );

      return res.status(response.status).json({
        success: false,
        message: "OpenRouter API request failed.",
        error: errorText,
      });
    }

    /* =====================================================
       PARSE RESPONSE
    ===================================================== */

    const data = await response.json();

    console.log(
      "OpenRouter Response:",
      JSON.stringify(data, null, 2)
    );

    /* =====================================================
       EXTRACT AI MESSAGE
    ===================================================== */

    const aiMessage =
      data?.choices?.[0]?.message?.content;

    if (!aiMessage) {
      return res.status(500).json({
        success: false,
        message: "AI returned an empty response.",
      });
    }

    /* =====================================================
       SEND RESPONSE TO FRONTEND
    ===================================================== */

    return res.status(200).json({
      success: true,
      message: aiMessage,
    });
  } catch (error) {
    console.error(
      "Server Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Something went wrong while contacting the AI.",
      error: error.message,
    });
  }
});

/* =========================================================
   START SERVER
========================================================= */

app.listen(PORT, () => {
  console.log(
    `Naichal AI backend running at http://localhost:${PORT}`
  );
});