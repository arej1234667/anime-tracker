import { useState, useEffect } from "react";

export default function App() {
  const [animeList, setAnimeList] = useState<string[]>([]);
  const [checked, setChecked] = useState<{ [key: string]: boolean }>({});
  const [newAnime, setNewAnime] = useState("");

  // Load saved data
  useEffect(() => {
    const savedList = localStorage.getItem("animeList");
    const savedChecked = localStorage.getItem("checkedAnime");

    if (savedList) setAnimeList(JSON.parse(savedList));
    else {
      setAnimeList([
        "Attack on Titan",
        "Death Note",
        "Chainsaw Man",
        "Blue Lock",
        "Horimiya"
      ]);
    }

    if (savedChecked) setChecked(JSON.parse(savedChecked));
  }, []);

  // Save list
  useEffect(() => {
    localStorage.setItem("animeList", JSON.stringify(animeList));
  }, [animeList]);

  // Save checked state
  useEffect(() => {
    localStorage.setItem("checkedAnime", JSON.stringify(checked));
  }, [checked]);

  const toggleCheck = (anime: string) => {
    setChecked({ ...checked, [anime]: !checked[anime] });
  };

  const addAnime = () => {
    if (newAnime.trim() === "") return;
    setAnimeList([...animeList, newAnime]);
    setNewAnime("");
  };

  const deleteAnime = (anime: string) => {
    setAnimeList(animeList.filter((a) => a !== anime));

    const updatedChecked = { ...checked };
    delete updatedChecked[anime];
    setChecked(updatedChecked);
  };

  // ✅ FIXED PROGRESS
  const watchedCount = animeList.filter((anime) => checked[anime]).length;

  const progress = animeList.length
    ? Math.round((watchedCount / animeList.length) * 100)
    : 0;

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "500px",
        margin: "auto",
        fontFamily: "sans-serif"
      }}
    >
      <h1>🎌 Anime Wishlist</h1>

      <p>Progress: {progress}% watched</p>

      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Add new anime..."
          value={newAnime}
          onChange={(e) => setNewAnime(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <button onClick={addAnime}>Add</button>
      </div>

      {animeList.map((anime, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "8px"
          }}
        >
          <div
            onClick={() => toggleCheck(anime)}
            style={{ cursor: "pointer" }}
          >
            <input
              type="checkbox"
              checked={checked[anime] || false}
              readOnly
            />
            <span
              style={{
                marginLeft: "10px",
                textDecoration: checked[anime] ? "line-through" : "none"
              }}
            >
              {anime}
            </span>
          </div>

          <button onClick={() => deleteAnime(anime)}>❌</button>
        </div>
      ))}
    </div>
  );
}