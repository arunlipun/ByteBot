import User from "../models/user.model.js";
import Bot from "../models/bot.model.js";
export const Message = async (req, res) => {
    // console.log("Message controller is called")
    try {
        const { text } = req.body;
        if (!text?.trim()) {
            return res.status(400).json({ error: "Text cannot be empty" });

        }
        const user = await User.create({
            sender: "user",
            text
        })

        //Data

        const botResponses = {
            "hello": "Hi, How I can help you!!",
            "hi": "Hello there! 👋",
            "can we become friend": "Yes, of course! 🤝",
            "how are you": "I'm just a bot, but I'm doing great! How about you?",
            "what is your name": "I’m ChatBot, your virtual assistant.",
            "who made you": "I was created by developers to help answer your questions.",
            "where are you from": "I live in the cloud — no rent, no bills!",
            "bye": "Goodbye! Have a great day.",
            "thank you": "You’re welcome!",
            "i love you": "That’s sweet ❤️! I’m here whenever you need me.",
            "what can you do": "I can chat with you, answer questions, tell jokes, and keep you company.",

            "good morning": "Good morning! ☀️ Have a productive day ahead.",
            "good night": "Good night 🌙, sweet dreams!",
            "sorry": "No problem, I never get upset 😃.",
            "hahaha": "😂 Glad to see you laughing!",
            "ok": "Okay 👍",
            "yes": "Great! ✅",
            "no": "Alright, let me know if you change your mind.",

            "tell me a joke": "😂 Why don’t skeletons fight each other? They don’t have the guts!",
            "motivate me": "💪 Don’t stop when you’re tired, stop when you’re done.",
            "sing a song": "🎶 I can’t sing, but I can share lyrics if you like.",
            "dance for me": "🕺 Haha, I can’t dance but I can send dance emojis 💃",
            "tell me a fact": "Did you know? Honey never spoils. Archaeologists found 3000-year-old honey still edible!",
            "who is your best friend": "You are! 🤗",
            "are you real": "I’m virtual, but my conversations are real 😉.",

            "what is python": "🐍 Python is a high-level, interpreted language famous for simplicity and wide applications like AI, ML, web, and automation.",
            "what is java": "☕ Java is an object-oriented, platform-independent language widely used in enterprise systems and Android apps.",
            "what is javascript": "JavaScript is the language of the web 🌐, used to make websites dynamic and interactive.",
            "what is html": "HTML (HyperText Markup Language) is the standard language for structuring web pages.",
            "what is css": "CSS (Cascading Style Sheets) styles HTML elements — colors, fonts, layouts.",
            "what is sql": "SQL is a standard language for storing, manipulating, and retrieving data in databases.",
            "what is api": "API (Application Programming Interface) allows two applications to talk to each other.",
            "what is git": "Git is a version control system to track code changes. Popular with GitHub.",
            "what is react": "React is a JavaScript library for building user interfaces, created by Facebook.",
            "what is nodejs": "Node.js is a runtime environment that allows running JavaScript on the server.",
            "what is mongodb": "MongoDB is a NoSQL database that stores data in flexible JSON-like documents.",
            "what is mern stack": "MERN = MongoDB, Express.js, React.js, Node.js. A full-stack framework for web apps.",
            "what is recursion": "Recursion is when a function calls itself to solve smaller problems. Needs a base case to stop looping.",
            "what is cloud computing": "Cloud computing means renting computing resources (servers, storage, databases) via the internet. Examples: AWS, Azure, GCP.",
            "what is machine learning": "Machine Learning is AI where systems learn patterns from data without explicit programming. Used in predictions, recommendations, etc.",
            "what is artificial intelligence": "AI is the simulation of human intelligence in machines — including ML, robotics, NLP, and more.",

            "who is prime minister of india": "Narendra Modi is the Prime Minister of India since 2014.",
            "who is president of india": "Droupadi Murmu is the current President of India (since 2022).",
            "who is virat kohli": "Virat Kohli is one of India’s greatest cricketers, known as the 'Chase Master'.",
            "what is ipl": "IPL (Indian Premier League) is a professional T20 cricket league held annually in India.",
            "who is elon musk": "Elon Musk is the CEO of Tesla, SpaceX, and founder of Neuralink and The Boring Company.",
            "who is sundar pichai": "Sundar Pichai is the CEO of Google and Alphabet Inc.",
            "who is bill gates": "Bill Gates is the co-founder of Microsoft and a philanthropist.",
            "what is nasa": "NASA is the US space agency responsible for space exploration and research.",
            "what is isro": "ISRO is the Indian Space Research Organisation, famous for Chandrayaan and Mangalyaan missions.",
            "what is olympics": "The Olympics is a global sporting event held every 4 years with athletes from around the world.",
            "what is fifa": "FIFA World Cup is the biggest football (soccer) tournament, held every 4 years.",
            "what is g20": "The G20 is a forum of 19 countries + EU discussing global economic issues.",
            "what is india": "India is the 7th largest country, famous for diversity, culture, and innovations. Capital: New Delhi.",
            "what is space": "Space is the vast universe beyond Earth, filled with stars, planets, galaxies, and mysteries.",

            "tell me about yourself": "I am your friendly chatbot 🤖. I was built to make conversations fun and useful!",
            "why should we hire you": "Because I am skilled, adaptive, and ready to contribute to your success.",
            "what is leadership": "Leadership is inspiring and guiding people towards a common goal.",

            "what is the time": "I can’t see a clock, but your device should know the time ⏰.",
            "what is the date": "📅 Today’s date is dynamic. (You can fetch using JS/Node.)",
            "what is 2+2": "2+2 = 4 ✅",
            "solve 5+3": "5 + 3 = 8 ✅",
            "solve 10*12": "10 * 12 = 120 ✅",

            "default": "🤔 Sorry, I didn’t get that. Can you rephrase?"
        }

        const normalizedText = text.toLowerCase().trim();

        const botResponse = botResponses[normalizedText] || "Sorry, I don't understand that!!!";

        const bot = await Bot.create({
            text: botResponse
        })

        return res.status(200).json({
            userMessage: user.text,
            botMessage: bot.text,
        })

    } catch (error) {
        console.log("Error in Message Controller:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
} 