import type { UserData } from '../../types/types';
import { profileDashboardLoader } from './ProfileDashboard.loader';

const ProfileDashboard = () => {
  const user = profileDashboardLoader() as UserData;

  return (
    <div>
      <p>Имя: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
};

export default ProfileDashboard;
