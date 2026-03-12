import type { GithubUser } from "../../types/github";

type UserCardProps = {
  user: GithubUser | null;
  loading: boolean;
  error: string;
};

const UserCard = ({ user, loading, error }: UserCardProps) => {
  if (loading) {
    return (
    <div className="flex flex-col justify-center items-center bg-[#d9d9d9] py-6 px-10 rounded-[10px] gap-2">
      <img
        src="/elements/loading.gif"
        alt="Loading user data"
        className="h-10 w-10"
      />
      <span className="text-gray-700 font-medium">
        Carregando usuário...
      </span>
    </div>
  );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center bg-[#d9d9d9] py-4 px-10 md:px-25 rounded-[10px] font-medium">
        <p className="text-red-500 whitespace-pre-line text-center">{error}</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <section className="flex flex-col md:flex-row gap-8 justify-center items-center bg-[#d9d9d9] rounded-[25px] px-8 py-3">
      <img
        src={user.avatar_url}
        alt={user.login}
        className="h-55 w-55 rounded-full object-cover border-4 border-[#005CFF]"
      />

      <div className="flex flex-col max-w-120">
        <span className="text-blue-600 font-bold text-[20px]">
          {user.name || user.login}
        </span>

        <p>{user.bio || "Este usuário não possui bio."}</p>
      </div>
    </section>
  );
};

export default UserCard;
