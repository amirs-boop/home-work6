import { IUser } from '../types';
import './UserCard.css';

interface UserCardProps {
  user: IUser;
  isSelected: boolean;
  onClick: (userId: number) => void;
}

const UserCard = ({ user, isSelected, onClick }: UserCardProps) => {
  return (
    <div
      className={`user-card ${isSelected ? 'user-card--selected' : ''}`}
      onClick={() => onClick(user.id)}
    >
      <div className="user-card__avatar">
        {user.name.charAt(0).toUpperCase()}
      </div>
      <div className="user-card__info">
        <h3 className="user-card__name">{user.name}</h3>
        <p className="user-card__email">{user.email}</p>
        <span className="user-card__company">{user.company.name}</span>
      </div>
    </div>
  );
};

export default UserCard;
