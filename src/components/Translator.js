import React, { useState } from "react";

export default function Translator() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [language, setLanguage] = useState("es"); // default: Spanish

  const translateText = async () => {
    const url = "https://text-translator2.p.rapidapi.com/translate";
    const options = {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        "X-RapidAPI-Key": "a90c08b49bmsh5b55044940b296ap1b5b30jsn0b036c4d499b", // <-- replace
        "X-RapidAPI-Host": "text-translator2.p.rapidapi.com",
      },
      body: new URLSearchParams({
        source_language: "en",
        target_language: language,
        text: inputText,
      }),
    };

    const response = await fetch(url, options);
    const result = await response.json();
    setTranslatedText(result.data.translatedText);
  };

  return (
    <div className="max-w-lg mx-auto mt-10 text-center">
      <h2 className="text-2xl font-bold mb-4">🌍 Text Translator</h2>

      <textarea
        className="border rounded w-full p-2 mb-2"
        placeholder="Enter English text..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <select
        className="border p-2 rounded mb-4"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="hi">Hindi</option>
        <option value="ta">Tamil</option>
        <option value="de">German</option>
      </select>

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={translateText}
      >
        Translate
      </button>

      <p className="mt-4 text-lg font-semibold">{translatedText}</p>
    </div>
  );
}
