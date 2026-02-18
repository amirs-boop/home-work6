import { useState, useEffect } from 'react';
import { IUser, IPost } from './types';
import { fetchUsers, fetchPostsByUser } from './api';
import UserList from './components/UserList';
import PostList from './components/PostList';
import './App.css';

const App = () => {
  const [users, setUsers] = useState<IUser[]>([]);
  const [posts, setPosts] = useState<IPost[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [postsLoading, setPostsLoading] = useState(false);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (error) {
        console.error('Ошибка загрузки пользователей:', error);
      }
    };
    loadUsers();
  }, []);

  const handleSelectUser = async (userId: number) => {
    if (selectedUserId === userId) return;
    setSelectedUserId(userId);
    setPostsLoading(true);
    try {
      const data = await fetchPostsByUser(userId);
      setPosts(data);
    } catch (error) {
      console.error('Ошибка загрузки постов:', error);
    } finally {
      setPostsLoading(false);
    }
  };

  const selectedUser = users.find((u) => u.id === selectedUserId);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__logo">UserHub</h1>
        <p className="app__subtitle">Выберите пользователя, чтобы посмотреть его посты</p>
      </header>
      <main className="app__main">
        <div className="app__sidebar">
          <UserList
            users={users}
            selectedUserId={selectedUserId}
            onSelectUser={handleSelectUser}
          />
        </div>
        <div className="app__content">
          {selectedUserId === null ? (
            <div className="app__empty">
              <div className="app__empty-icon">👈</div>
              <p>Выберите пользователя из списка слева</p>
            </div>
          ) : (
            <PostList
              posts={posts}
              loading={postsLoading}
              userName={selectedUser?.name ?? ''}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
