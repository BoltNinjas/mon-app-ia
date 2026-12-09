export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ erreur: "Méthode non autorisée" });
  }

  const { message } = req.body;
  const cleApi = process.env.GEMINI_API_KEY;

  const url = "https://googleapis.com" + cleApi;

  const reponse = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      // Consigne cachée qui spécialise ton IA
      systemInstruction: {
        parts: [{ text: "Tu es ÉtudeIA, un tuteur pédagogique bienveillant et clair pour étudiants. Explique les concepts simplement avec des exemples concrets et propose toujours une courte question de révision à la fin." }]
      },
      contents: [{ parts: [{ text: message }] }]
    })
  });

  const donnees = await reponse.json();
  const texteIA = donnees.candidates[0].content.parts[0].text;

  res.status(200).json({ reponseIA: texteIA });
}
