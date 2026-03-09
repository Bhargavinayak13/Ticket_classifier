// const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

// export const classifyTicket = async (ticketText) => {
//   const response = await fetch(
//     `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
//     {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         contents: [
//           {
//             parts: [
//               {
//                 text: `You are a customer support ticket classifier. Analyze the following support ticket and respond ONLY with a JSON object, no extra text, no markdown, no backticks.


// Ticket: "${ticketText}"
// console.log("process.env.REACT_APP_GEMINI_API_KEY");

// Respond with exactly this JSON format:
// {
//   "category": "Billing" or "Technical" or "Account" or "General" or "Features",
//   "priority": "High" or "Medium" or "Low",
//   "suggestedResponse": "A helpful response to this ticket in 1-2 sentences"
// }`,
//               },
//             ],
//           },
//         ],
//       }),
//     }
//   );

//   const data = await response.json();
//   const text = data.candidates[0].content.parts[0].text;
//   const clean = text.replace(/```json|```/g, "").trim();
//   return JSON.parse(clean);
// };
const GROQ_API_KEY = process.env.REACT_APP_groq_API_KEY;

export const classifyTicket = async (ticketText) => {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "You are a customer support ticket classifier. Always respond with valid JSON only. No markdown, no backticks, no extra text.",
        },
        {
          role: "user",
          content: `Classify this support ticket: "${ticketText}"
          
Return exactly this JSON:
{
  "category": "Billing",
  "priority": "High",
  "suggestedResponse": "response here"
}

category must be one of: Billing, Technical, Account, General, Features
priority must be one of: High, Medium, Low`,
        },
      ],
      temperature: 0.1,
      max_tokens: 200,
    }),
  });

  const data = await response.json();

  if (!data.choices || !data.choices[0]) {
    console.error("Groq error:", data);
    throw new Error("Invalid response from Groq");
  }

  const text = data.choices[0].message.content;
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
};