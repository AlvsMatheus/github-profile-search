import type { GithubUser } from "../types/github";

export const fetchGithubUser = async (
  username: string,
): Promise<GithubUser> => {

  await new Promise((resolve) => setTimeout(resolve, 1000));

  const res = await fetch(`https://api.github.com/users/${username}`);
  if (!res.ok) {
    throw new Error(
      "Nenhum perfil foi encontrado com esse nome de usuário.\nTente novamente",
    );
  }
  return res.json();
};
