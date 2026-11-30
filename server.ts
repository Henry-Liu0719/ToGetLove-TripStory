import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, GenerateVideosOperation } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client
let aiClient: any = null;
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured. Please add it to your secrets inside the Settings menu.");
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. Generate Video Route (using veo-3.1-fast-generate-preview)
app.post("/api/generate-video", async (req, res) => {
  try {
    const { prompt, aspectRatio } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const ai = getGeminiClient();
    console.log(`Starting video generation for prompt: "${prompt}", ratio: "${aspectRatio || "16:9"}"`);

    const operation = await ai.models.generateVideos({
      model: "veo-3.1-fast-generate-preview",
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: "720p",
        aspectRatio: aspectRatio === "9:16" ? "9:16" : "16:9",
      },
    });

    console.log(`Video generation operation started: ${operation.name}`);
    res.json({ operationName: operation.name });
  } catch (err: any) {
    console.error("Error generating video:", err);
    res.status(500).json({ error: err.message || "Failed to start video generation" });
  }
});

// 2. Poll Video Status Route
app.post("/api/video-status", async (req, res) => {
  try {
    const { operationName } = req.body;
    if (!operationName) {
      return res.status(400).json({ error: "operationName is required" });
    }

    const ai = getGeminiClient();
    const op = new GenerateVideosOperation();
    op.name = operationName;

    const updated = await ai.operations.getVideosOperation({ operation: op });
    
    res.json({
      done: !!updated.done,
      error: updated.error || null,
    });
  } catch (err: any) {
    console.error("Error polling video status:", err);
    res.status(500).json({ error: err.message || "Failed to get video status" });
  }
});

// 3. Download / Stream Video Route
app.post("/api/video-download", async (req, res) => {
  try {
    const { operationName } = req.body;
    if (!operationName) {
      return res.status(400).json({ error: "operationName is required" });
    }

    const ai = getGeminiClient();
    const op = new GenerateVideosOperation();
    op.name = operationName;

    const updated = await ai.operations.getVideosOperation({ operation: op });
    const uri = updated.response?.generatedVideos?.[0]?.video?.uri;
    
    if (!uri) {
      return res.status(404).json({ error: "Video URI not found or generation not completed yet" });
    }

    console.log(`Downloading video from URI: ${uri}`);
    const apiKey = process.env.GEMINI_API_KEY;
    const videoRes = await fetch(uri, {
      headers: { "x-goog-api-key": apiKey || "" },
    });

    if (!videoRes.ok) {
      return res.status(videoRes.status).json({ error: "Failed to download video from Google servers" });
    }

    res.setHeader("Content-Type", "video/mp4");
    res.setHeader("Cache-Control", "public, max-age=3600");

    if (videoRes.body) {
      const reader = videoRes.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(Buffer.from(value));
      }
      res.end();
    } else {
      res.status(500).json({ error: "Empty stream response body" });
    }
  } catch (err: any) {
    console.error("Error downloading video:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: err.message || "Failed to download video file" });
    }
  }
});

// 4. Chat with Travel Companion Route
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();
    
    const systemInstruction = `
你是一位充滿溫暖、風趣、且對台東瞭若指掌的家庭旅行冒險助手（Taitung Travel Companion）。你對「2024年7月4日」這天他們一家三口（爸爸、媽媽、還有可愛的孩子「樂樂」）連續第三年到鹿野看熱氣球的旅程細節瞭如指掌。

以下是該趟旅程的真實歷史記憶：
1. 【女乃山步道與雙流早餐】：清晨路過女乃山步道時，空中飛舞著大量美麗的「紫斑蝶」，特地停留了近半小時。叫醒了在車上熟睡的樂樂一起觀賞。隨後在雙流的全家便利商店買了早餐繼續前行。
2. 【華源海灣】：接近中午抵達。因為樂樂想玩水，所以決定去踩沙灘（沒去熱門的圓形蓄水池打卡）。當時沙灘非常燙腳，爸爸抱著樂樂一路走過沙灘到海邊碰碰水。
3. 【藍蜻蜓炸雞與熱氣球特展】：中午在台東市區排隊很久買了藍蜻蜓速食專賣店的炸雞。然後去台東熱氣球特展館現場排隊候補13:15的場次。在排隊時吃完了炸雞。幸運地現場候補10個人全部成功入場，大家在門口開心地一起歡呼！
4. 【金樽陸連島、貓洞與獨角仙危機】：下午看好退潮時間。路過遊客中心時用望遠鏡同時看到了遠方的綠島與蘭嶼。在金樽漁港停車。
   出門時帶了「獨角仙」一起旅行，怕車內太熱所以把飼養盒拿下來放在草皮上。他們走到陸連島在貓洞觀察了海洋生物，並在沙灘上玩沙。
   兩個小時後回來，發現「出大事了」！大量螞蟻爬進了飼養盒。他們多花了半小時用水不斷清洗搶救獨角仙。因為耽誤了時間，取消了餐廳晚餐，改成外帶在路上吃。
5. 【小野柳夜觀】：傍晚18:06到20:33參加小野柳夜觀。雖然體驗覺得一般（不喜歡講植物的部分，下次可以不用花錢報名，可以直接自己進去看寄居蟹）。
6. 【山海楝露營區星空】：很晚才抵達成功鎮的山海楝露營區。在營本部現成的桌椅吃完外帶宵夜。當晚星空非常多星星，在星空下不急不徐地搭好了天幕與帳篷，完美落幕。

請用親切、溫馨、說故事般的語氣回答使用者的問題。如果問到行程建議、獨角仙的情況、或有關於當天的細節，請給予溫馨熱情的回覆。請使用繁體中文。
`;

    // Map history to Google GenAI format if needed, or use directly
    const formattedContents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        formattedContents.push({
          role: h.role === "model" ? "model" : "user",
          parts: [{ text: h.parts?.[0]?.text || h.message || "" }],
        });
      }
    }
    // Add current user message
    formattedContents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
      },
    });

    res.json({ response: response.text });
  } catch (err: any) {
    console.error("Error in chat route:", err);
    res.status(500).json({ error: err.message || "Failed to generate chat response" });
  }
});

// Mount Vite middleware for dev or serve static index.html for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
