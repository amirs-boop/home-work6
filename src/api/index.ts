import { IUser, IPost } from '../types';

export const fetchUsers = async (): Promise<IUser[]> => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!response.ok) {
    throw new Error(`Ошибка: ${response.status}`);
  }
  const users: IUser[] = await response.json();
  return users;
};

export const fetchPostsByUser = async (userId: number): Promise<IPost[]> => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
  );
  if (!response.ok) {
    throw new Error(`Ошибка: ${response.status}`);
  }
  const posts: IPost[] = await response.json();
  return posts;
};
