const apiKey = ""; // اگر API Key دارید اینجا بگذارید

export const callGemini = async (prompt, systemInstruction = "") => {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], systemInstruction: { parts: [{ text: systemInstruction }] } }) });
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Error.";
  } catch (error) { return "Busy."; }
};