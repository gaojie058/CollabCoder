const { OpenAI } = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const getResponseData = async (promptText) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4-0613",
      messages: [{ role: "user", content: promptText }],
    });
    return completion.choices[0].message.content;
  } catch (error) {
    console.error("Error:", error);
  }
};

module.exports = getResponseData;
