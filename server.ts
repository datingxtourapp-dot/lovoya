import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize server-side Gemini client with proper telemetry
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please configure it in the Secrets panel in AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } }
    });
  }
  return aiClient;
}

// Unsplash profile images curated for real travel personas
const REAL_IMAGE_BANK = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80", // female, classic travel portrait
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80", // male, rugged travel portrait
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80", // female
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80", // male
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80", // female
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80", // male
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80"  // female
];

// Helper to secure AI responses
const handleApiError = (res: express.Response, error: any, customMsg: string) => {
  console.error(`${customMsg}:`, error);
  res.status(500).json({
    error: true,
    message: customMsg,
    details: error instanceof Error ? error.message : String(error)
  });
};

/* ==========================================
   API ENDPOINT: recommend-people
   Generates 3 rich compatible matching explorers based on user settings
   ========================================== */
app.post("/api/recommend-people", async (req, res) => {
  try {
    const { userArchetype, userBudget, userTravelStyle, userIdealDatingStyle, locationInput } = req.body;
    const ai = getGeminiClient();

    const prompt = `
      You are Lovoya's core relationship matching engine. Generate 3 matching traveler profiles that would be highly compatible with the following user profile:
      - Current Destination Interest: ${locationInput || "Kyoto, Japan"}
      - Travel Archetype: ${userArchetype || "Santorini Sun-Chaser"}
      - Ideal Travel Style: ${userTravelStyle || "Leisurely and Spontaneous exploration"}
      - Ideal Dating Style: ${userIdealDatingStyle || "Deep stargazing and wine talks"}
      - Budget Profile: ${userBudget || "Moderate boutique / luxury splits"}

      Your response must return a JSON array containing EXACTLY 3 objects with the following properties:
      - id: unique string like "ai-match-1", "ai-match-2", etc.
      - name: full name of the matching traveler
      - age: a realistic age integer between 24 and 35
      - matchPercent: compatibility percentage (integer, 84 to 99)
      - avatar: choose an absolute image URL from these selected curated profile pictures: ${JSON.stringify(REAL_IMAGE_BANK)}
      - archetype: a creative, travel-vibe title reflecting their style (e.g. "Alpine Trailblazer", "Shimokitazawa Record Scavenger", "Aegean Sun-Worshiper")
      - tagline: an inviting, heartfelt 1-sentence quote expressing their life or travel style
      - sharedWanderlust: an array of 3 specific, romantic or adventurous experiential activities they'd love to share with the user in ${locationInput || "their destination"}
      - storySnippet: a vivid, warm, 2-sentence story paragraph illustrating a memorable moment of their last travel or their philosophy on love and roads
      - compatibilityWeights: an object with { travel: number, social: number, dating: number } (each an integer out of 100)
      - detailedCompatibility: a 2-sentence explanation of why they are the perfect match based on the user's specific answers and archetype.

      Respond ONLY with the JSON array. Do not enclose it in markdown blocks other than JSON-formatted text.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    res.json(JSON.parse(text || "[]"));
  } catch (error) {
    handleApiError(res, error, "Failed to generate AI traveler recommendations");
  }
});

/* ==========================================
   API ENDPOINT: predict-compatibility
   Generates a deep compatibility breakdown between two profiles
   ========================================== */
app.post("/api/predict-compatibility", async (req, res) => {
  try {
    const { userProfile, partnerProfile } = req.body;
    const ai = getGeminiClient();

    const prompt = `
      You are Lovoya's Relationship and Co-Pilot Compatibility Predictor. Perform a deep comparative analysis between:
      User:
      - Name: ${userProfile.name}
      - Archetype: ${userProfile.archetype}
      - Travel Intentions: ${userProfile.travelStyle || "Spontaneous exploration"}
      - Dating Style: ${userProfile.datingStyle || "Cozy talks"}
      
      Partner:
      - Name: ${partnerProfile.name}
      - Archetype: ${partnerProfile.archetype}
      - Tagline: ${partnerProfile.tagline}

      Analyze how they integrate in travel logistics, social interaction, and emotional dating styles.
      Your response must return a single JSON object with these fields:
      - overallScore: integer (75 to 99)
      - travelCompatibility: integer (75 to 100)
      - socialCompatibility: integer (75 to 100)
      - datingCompatibility: integer (75 to 100)
      - compatibilityBreakdown: a deep, engaging, warm, professional 3-sentence psychological synthesis explaining why their personalities fit and how travel will strengthen their connection
      - potentialFrictionPoints: an array of 2 realistic friction items (e.g. "Differences in pace during spontaneous detours vs scheduled stays")
      - coPilotTips: an array of 3 highly actionable, empathetic, tactical dating and trip coaching tips for their next adventure together.

      Respond ONLY with the JSON object.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error) {
    handleApiError(res, error, "Failed to analyze AI compatibility score");
  }
});

/* ==========================================
   API ENDPOINT: optimize-itinerary
   Generates a bespoke, gorgeous, curated co-pilot travel schedule
   ========================================== */
app.post("/api/optimize-itinerary", async (req, res) => {
  try {
    const { destination, daysCount, travelStyle, userVibe, partnerName } = req.body;
    const ai = getGeminiClient();

    const prompt = `
      You are Lovoya's smart AI concierges. Build a premium, romantic travel itinerary designed for two compatible souls (User & their co-pilot ${partnerName || "Partner"}) traveling in:
      - Destination: ${destination || "Amalfi Coast, Italy"}
      - Number of Days: ${daysCount || 3}
      - Preferred Travel Style: ${travelStyle || "Romantic / Spontaneous"}
      - Overall Vibe: ${userVibe || "Sunsets, vintage cars, slow cafes"}

      Your response must return a single JSON object containing:
      - title: A beautifully styled title for the itinerary (e.g., "The Sweet Escaping: Amalfi Gold Trail")
      - highlight: A poetic, 1-sentence descriptor of what makes this itinerary magical for couples.
      - days: An array of ${daysCount || 3} day objects, each containing:
        - dayNum: integer representing the day (e.g. 1)
        - theme: The conceptual theme of the day (e.g., "Cliffside Drift & Candlelight Tables")
        - activities: An array of 3 activities (Morning, Afternoon, Sunset & Dinner). Each activity needs:
          - time: string representing the slot
          - title: name of the activity
          - description: 1-2 sentence lively action-oriented explanation
          - insiderTip: a premium co-pilot hack or "dating trick" (e.g. "Order the lemon sorbet served inside a frozen Amalfi rind to split")
      - packingEssentials: an array of 3 unique, specific items to pack
      - safetyIndex: safety index rating and advice for the coordinates (e.g. "9.5/10 - Extremely safe; opt for registered water taxis after nightfall").

      Respond ONLY with the JSON representation.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error) {
    handleApiError(res, error, "Failed to optimize AI co-pilot itinerary");
  }
});

/* ==========================================
   API ENDPOINT: vibe-check
   Evaluates conversations and interactions to guarantee absolute safety and trust
   ========================================== */
app.post("/api/vibe-check", async (req, res) => {
  try {
    const { partnerName, messageHistory } = req.body;
    const ai = getGeminiClient();

    const prompt = `
      You are Lovoya's Safety and Trust Moderation Officer. Evaluate the conversation snippet or behavior description of a travel companion to ensure premium security and respect (especially supporting safe, comfortable meetups and women-specific trust controls):
      - Partner Name: ${partnerName || "Explorer"}
      - Conversation Outline: ${messageHistory || "Discussing meeting at night by a quiet alley, refusing profile verification, asking to split a rental immediately before meeting"}

      Your response must return a single JSON object containing:
      - riskRating: string ("low" | "medium" | "high")
      - trustSignals: an array of positive green flags observed (e.g. "Openness to public meetups", "Standard identity validation")
      - redFlags: an array of cautious yellow/red flag indicators detected (e.g. "Urging direct cash wire splits", "Isolating meeting locations")
      - safetyAdvice: a warm, highly defensive, supportive advice sentence on how the user should navigate this interaction safely (e.g., "Insist on meeting at a busy public cafe first, and ensure live location tracking is shared via Lovoya Security Panel").

      Respond ONLY with the JSON object.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error) {
    handleApiError(res, error, "Failed to perform security vibe check");
  }
});

/* ==========================================
   API ENDPOINT: suggest-experiences
   Generates a list of original, romantic duo adventure items
   ========================================== */
app.post("/api/suggest-experiences", async (req, res) => {
  try {
    const { destination, vibeFocus } = req.body;
    const ai = getGeminiClient();

    const prompt = `
      You are Lovoya's curator of rare experiences. Draft 4 highly original travel goals for two travelers in "${destination || "Japan"}".
      - Vibe Focus: ${vibeFocus || "romantic and cozy"}

      Your response must return a JSON array containing EXACTLY 4 objects with:
      - title: Concise, highly inspiring activity description (e.g., "Find the thousand-year moss temple gate in Arashiyama")
      - category: One of "nature" | "adventure" | "romantic" | "food"
      - completed: false
      - sticker: choose one of "heart" | "stamp" | "star" | "plane"
      - vibeAccent: a 3-word poetic vibe tag (e.g., "Mossy Dusk Silence", "Warm Citrus Glow")

      Respond ONLY with the JSON array.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    res.json(JSON.parse(response.text || "[]"));
  } catch (error) {
    handleApiError(res, error, "Failed to suggest new travel experiences");
  }
});

async function bootstrapServer() {
  // Serve frontend static files or handle Vite Dev Mode routing
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Fallback error handler for any uncaught routes
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("Unhandled express route error:", err);
    res.status(500).send("Something went wrong inside the server container.");
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[LOVOYA BACKEND] Live on port ${PORT} with Google Gemini API Proxy...`);
  });
}

bootstrapServer().catch((err) => {
  console.error("Failed to bootstrap server container:", err);
});
