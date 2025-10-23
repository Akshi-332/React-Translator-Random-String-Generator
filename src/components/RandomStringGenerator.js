import React, { useState, useCallback, useEffect } from "react";

export default function RandomStringGenerator() {
  const [randomString, setRandomString] = useState("");

  const generateString = useCallback(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let str = "";
    for (let i = 0; i < 10; i++) {
      str += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setRandomString(str);
  }, []);

  useEffect(() => {
    generateString(); // generate on mount
  }, [generateString]);

  return (
    <div className="text-center mt-10">
      <h2 className="text-2xl font-bold mb-4">🎲 Random String Generator</h2>
      <p className="text-xl mb-4 font-mono">{randomString}</p>
      <button
        className="bg-green-500 text-white px-4 py-2 rounded"
        onClick={generateString}
      >
        Generate New String
      </button>
    </div>
  );
}
