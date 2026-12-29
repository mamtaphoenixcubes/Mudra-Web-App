"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import SearchResultsAbout from "../../components/SearchResults/SearchResultsAbout";
import SearchResultsHero from "../../components/SearchResults/SearchResultsHero";

const API_BASE_URL = (process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "http://localhost:1337").replace(/\/+$/, "");

function subscribeToSearchQuery(callback) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getSearchQuery() {
  return new URLSearchParams(window.location.search).get("q") || "";
}

export default function SearchResults() {
  const query = useSyncExternalStore(subscribeToSearchQuery, getSearchQuery, () => "");
  const [searchState, setSearchState] = useState({ query: "", response: null, error: "" });
  const searchTerm = query.trim();
  const isCurrentSearchLoaded = searchState.query === searchTerm;
  const response = isCurrentSearchLoaded ? searchState.response?.data : null;
  const loading = Boolean(searchTerm && !isCurrentSearchLoaded);
  const error = isCurrentSearchLoaded ? searchState.error : "";

  useEffect(() => {
    const searchTerm = query.trim();
    if (!searchTerm) return undefined;

    const controller = new AbortController();
    const params = new URLSearchParams({ q: searchTerm, page: "1", pageSize: "20" });

    fetch(`http://192.168.1.8:1337/api/web/search?${params.toString()}`, {
      signal: controller.signal,
    })
      .then(async (result) => {
        if (!result.ok) throw new Error(`Search failed (${result.status})`);
        return result.json();
      })
      .then((data) => {
        console.log("Search API response:", data);
        setSearchState({ query: searchTerm, response: data, error: "" });
      })
      .catch((fetchError) => {
        if (fetchError.name !== "AbortError") {
          setSearchState({
            query: searchTerm,
            response: null,
            error: fetchError.message || "Unable to load search results.",
          });
        }
      });

    return () => controller.abort();
  }, [query]);

  const handleSearch = (searchTerm) => {
    const nextQuery = searchTerm.trim();
    const url = new URL(window.location.href);
    if (nextQuery) url.searchParams.set("q", nextQuery);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <main>
      <SearchResultsHero query={query} onSearch={handleSearch} />
      <div className="max-w-10xl mx-auto">
        <hr className="border-t border-gray-300" />
      </div>
      <SearchResultsAbout
        response={response}
        query={query}
        loading={loading}
        error={error}
      />
    </main>
  );
}