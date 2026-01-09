import express from "express";
import { createClient } from "redis";

const app = express();
app.use(express.json());

const client = createClient();
client.connect();

app.post("/submit", async (req, res) => {
    const { problemId, userId, code, language } = req.body;

    // Push this to a database -> prisma.submissions.create();

    try {
        // Pushing this to Redis Queue
        await client.lPush("submissions", JSON.stringify({problemId, userId, code, language}));
    
        res.json({
            message: "Submission received!"
        });
    } catch(err) {
        res.json({
            message: "Submission failed!"
        });
    }

});

app.listen(3000);