import React, { useState } from "react";

type SearchType = {
  onSearch: (username: string) => void;
  loading: boolean;
};

const Search = ({ onSearch, loading }: SearchType) => {
  const [username, setUsername] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!username.trim()) return;
    onSearch(username);
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-105">
      <label htmlFor="github-user" className="sr-only">
        Usuário do Github
      </label>
      <div className="flex items-center w-full bg-white rounded-[10px] overflow-hidden">
        <input
          onChange={(e) => setUsername(e.target.value)}
          value={username}
          id="github-user"
          type="text"
          placeholder="Digite um usuário do Github"
          className="flex-1 w-60 md:w-105 pl-3 py-3 focus:outline-none placeholder:text-black placeholder:font-medium"
        />
        <button
          disabled={loading}
          type="submit"
          className="flex items-center justify-center w-12 h-full bg-[#005CFF] rounded-lg cursor-pointer hover:bg-[#367cf5] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img
            className="h-6"
            src="/icons/icon_search.png"
            alt="magnifying icon"
          />
        </button>
      </div>
    </form>
  );
};

export default Search;
