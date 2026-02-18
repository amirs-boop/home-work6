import { IUser } from '../types';
import UserCard from './UserCard';
import './UserList.css';

interface UserListProps {
  users: IUser[];
  selectedUserId: number | null;
  onSelectUser: (userId: number) => void;
}

const UserList = ({ users, selectedUserId, onSelectUser }: UserListProps) => {
  return (
    <aside className="user-list">
      <h2 className="user-list__title">Пользователи</h2>
      <div className="user-list__items">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            isSelected={selectedUserId === user.id}
            onClick={onSelectUser}
          />
        ))}
      </div>
    </aside>
  );
};

export default UserList;
