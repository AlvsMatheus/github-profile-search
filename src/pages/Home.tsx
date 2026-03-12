import type { GithubUser } from "../types/github";
import { useState } from "react";
import { fetchGithubUser } from "../services/github";
import Logo from "../components/home/Logo";
import Search from "../components/home/Search";
import UserCard from "../components/home/UserCard";

const Home = () => {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState("");

  const handleSearch = async (username: string) => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchGithubUser(username);
      setUser(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden flex justify-center items-center min-h-screen w-full bg-[#1F1F1F] px-6">
      <div className="pointer-events-none absolute -top-50 lg:-top-30 lg:-right-30 w-150 h-150 rounded-full bg-[radial-gradient(circle,rgba(0,92,255)_0%,rgba(0,92,255,0.3)_30%,transparent_70%)] blur-[80px]" />
      <img
        src="/elements/square.png"
        className="hidden lg:block absolute lg:top-38 lg:left-15 h-60 w-56"
      />
      <section className="relative flex items-center flex-col gap-8 z-10 min-h-120 w-full max-w-277 p-7 bg-black">
        <div className="pointer-events-none absolute -bottom-50 -left-130 w-150 h-150 rounded-full bg-[radial-gradient(circle,rgba(0,92,255)_0%,rgba(0,92,255,0.3)_30%,transparent_70%)] blur-[80px]" />
        <section className="flex flex-col gap-6">
          <Logo />
          <Search onSearch={handleSearch} loading={loading}/>
        </section>
        <UserCard user={user} loading={loading} error={error} />
      </section>
    </section>
  );  
};

export default Home;
