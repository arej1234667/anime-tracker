import { useState, useEffect } from "react";

export default function App() {
  const [animeList, setAnimeList] = useState<any[]>([]);
  const [newAnime, setNewAnime] = useState("");
  const [category, setCategory] = useState("General");
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Load
  useEffect(() => {
    const saved = localStorage.getItem("animeData");
    if (saved) setAnimeList(JSON.parse(saved));
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem("animeData", JSON.stringify(animeList));
  }, [animeList]);

  const addAnime = () => {
    if (!newAnime.trim()) return;
    setAnimeList([
      ...animeList,
      {
        name: newAnime,
        watched: false,
        rating: 0,
        category,
        status: "Plan"
      }
    ]);
    setNewAnime("");
  };

  const toggleWatch = (index: number) => {
    const updated = [...animeList];
    updated[index].watched = !updated[index].watched;
    updated[index].status = updated[index].watched ? "Completed" : "Watching";
    setAnimeList(updated);
  };

  const deleteAnime = (index: number) => {
    setAnimeList(animeList.filter((_, i) => i !== index));
  };

  const setRating = (index: number, rating: number) => {
    const updated = [...animeList];
    updated[index].rating = rating;
    setAnimeList(updated);
  };

  const changeStatus = (index: number, status: string) => {
    const updated = [...animeList];
    updated[index].status = status;
    setAnimeList(updated);
  };

  const filteredList = animeList
    .filter((a) =>
      statusFilter === "All" ? true : a.status === statusFilter
    )
    .filter((a) => a.name.toLowerCase().includes(search.toLowerCase()));

  const watchedCount = animeList.filter((a) => a.watched).length;
  const progress = animeList.length
    ? Math.round((watchedCount / animeList.length) * 100)
    : 0;

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "700px",
        margin: "auto",
        fontFamily: "sans-serif",
        background: "#020617",
        color: "white",
        minHeight: "100vh"
      }}
    >
      <h1 style={{ textAlign: "center" }}>🎌 Anime Tracker PRO</h1>

      <p style={{ textAlign: "center" }}>
        {watchedCount}/{animeList.length} Completed • {progress}%
      </p>

      {/* Search */}
      <input
        placeholder="Search anime..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px" }}
      />

      {/* Filters */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option>
          <option>Watching</option>
          <option>Completed</option>
          <option>Plan</option>
        </select>
      </div>

      {/* Add Section */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Add anime..."
          value={newAnime}
          onChange={(e) => setNewAnime(e.target.value)}
          style={{ flex: 1, padding: "10px", borderRadius: "8px" }}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>General</option>
          <option>Action</option>
          <option>Romance</option>
          <option>Dark</option>
          <option>Comedy</option>
        </select>

        <button onClick={addAnime}>Add</button>
      </div>

      {/* List */}
      {filteredList.map((anime, index) => (
        <div
          key={index}
          style={{
            background: "#0f172a",
            padding: "12px",
            borderRadius: "12px",
            marginBottom: "10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div>
            <div
              onClick={() => toggleWatch(index)}
              style={{
                cursor: "pointer",
                fontWeight: "bold",
                textDecoration: anime.watched ? "line-through" : "none"
              }}
            >
              {anime.name}
            </div>

            <div style={{ fontSize: "12px", opacity: 0.7 }}>
              {anime.category} • {anime.status}
            </div>

            {/* Rating */}
            <div>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setRating(index, star)}
                  style={{ cursor: "pointer", color: star <= anime.rating ? "gold" : "gray" }}
                >
                  ★
                </span>
              ))}
            </div>

            {/* Status Change */}
            <select
              value={anime.status}
              onChange={(e) => changeStatus(index, e.target.value)}
            >
              <option>Watching</option>
              <option>Completed</option>
              <option>Plan</option>
            </select>
          </div>

          <button onClick={() => deleteAnime(index)}>❌</button>
        </div>
      ))}
    </div>
  );
}
