const templates = {
  content: ({prompt,audience}) => `Headline: ${prompt || "Ideas that move your business forward"}\n\nAudience: ${audience || "Small business owners"}\n\nCaption: Share one useful insight that helps your audience solve a real problem. Explain how your business can help, then invite readers to start a conversation.\n\nCTA: Get in touch today.\n#BusinessGrowth #Marketing`,
  followup: ({prompt,audience}) => `Subject: Following up\n\nHi ${audience || "there"},\n\nThank you for your interest in ${prompt || "our services"}. I wanted to check whether you have any questions and see if I can share anything else that would help. Would you be available for a brief conversation this week?\n\nBest,\nYour Growth Team`,
  campaign: ({prompt,audience}) => `Campaign: ${prompt || "Generate qualified leads"}\nAudience: ${audience || "Prospective customers"}\n\nGoal: Generate relevant enquiries.\nMessage: Focus on one customer problem, communicate a clear benefit, and use one call to action.\nChannels: LinkedIn posts, an email sequence, and a focused landing page.\nMeasure: Reach, clicks, enquiries, qualified leads, and conversions.`
};
export async function makeText({kind,prompt,audience}) {
  if (!process.env.OPENAI_API_KEY) return templates[kind]({prompt,audience});
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method:"POST",
    headers:{"Content-Type":"application/json",Authorization:`Bearer ${process.env.OPENAI_API_KEY}`},
    body:JSON.stringify({model:"gpt-4o-mini",messages:[
      {role:"system",content:"You are a helpful, ethical small-business marketing assistant. Write concise, practical and editable outputs. Do not promise results."},
      {role:"user",content:`Create a ${kind}. Topic: ${prompt || "business growth"}. Audience: ${audience || "small business owners"}.`}
    ],temperature:0.7})
  });
  if (!r.ok) throw new Error("AI request failed");
  const data=await r.json();
  return data.choices?.[0]?.message?.content || templates[kind]({prompt,audience});
}
