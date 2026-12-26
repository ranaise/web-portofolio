"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { library } from "@/data/game-library";

const genres = Array.from(new Set(library.flatMap(game => game.genres))).sort();
const types = Array.from(new Set(library.flatMap(game => game.gameplay))).sort();
const initial = { search: "", status: "", genre: "", type: "" };
const limit = 6;

export function GameLibrary() {
  const [filters, setFilters] = useState(initial);
  const [expanded, setExpanded] = useState(false);
  function change(values: Partial<typeof initial>) {
    setExpanded(false);
    setFilters({ ...filters, ...values });
  }
  const query = filters.search.trim().toLowerCase();
  const matches = library.filter(game =>
    [game.title, ...(game.includes ?? [])].some(name => name.toLowerCase().includes(query))
    && (!filters.status || (filters.status === "current") === !!game.current)
    && (!filters.genre || game.genres.includes(filters.genre))
    && (!filters.type || game.gameplay.includes(filters.type))
  );

  return (
    <div className="catalog">
      <div className="catalog-filters" role="search" aria-label="Game library">
        <label><Search aria-hidden /><input type="search" value={filters.search} aria-label="Search by title" placeholder="Search by title" onChange={e => change({ search: e.target.value })} /></label>
        <select aria-label="Play history" value={filters.status} onChange={e => change({ status: e.target.value })}>
          <option value="">All history</option>
          <option value="current">Currently playing</option>
          <option value="past">Previously played</option>
        </select>
        <select aria-label="Genre" value={filters.genre} onChange={e => change({ genre: e.target.value })}>
          <option value="">All genres</option>
          {genres.map(value => <option key={value}>{value}</option>)}
        </select>
        <select aria-label="Gameplay type" value={filters.type} onChange={e => change({ type: e.target.value })}>
          <option value="">All gameplay</option>
          {types.map(value => <option key={value}>{value}</option>)}
        </select>
      </div>
      <div className="catalog-status">
        <span role="status">{matches.length} of {library.length} titles</span>
        <button type="button" onClick={() => change(initial)}>Clear filters</button>
      </div>
      <ul id="game-list">
        {matches.slice(0, expanded ? undefined : limit).map(game => (
          <li key={game.title}>
            <strong>{game.title}</strong>
            <span>{game.platform ? "Platform" : [...game.genres, ...game.gameplay].join(" · ") || "Series"}</span>
            <span className={game.current ? "playing-now" : ""}>{game.current ? "Playing now" : "Past"}</span>
            {game.includes && <span className="mini-games">{game.includes.join(" · ")}</span>}
          </li>
        ))}
      </ul>
      {!matches.length && <p className="library-empty">No titles match. Try a shorter name or clear the filters to see the full list.</p>}
      {matches.length > limit &&
        <button type="button" className="text-action" aria-expanded={expanded} aria-controls="game-list"
          onClick={() => {
            if (expanded) document.getElementById("library")?.scrollIntoView();
            setExpanded(!expanded);
          }}>
          {expanded ? "Show fewer" : `Show all ${matches.length} titles`} <ChevronDown />
        </button>}
    </div>
  );
}
