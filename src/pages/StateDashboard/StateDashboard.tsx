import { useLoaderData, useNavigation } from 'react-router-dom';

const StateDashboard = () => {
  const userData = useLoaderData();
  const navigation = useNavigation();

  if (navigation.state === 'loading') {
    return <h1>Загрузка...</h1>;
  }

  return (
    <div>
      <h2>Данные пользователя получены: </h2>
      <p>Name: {userData.name}</p>
      <p>Email: {userData.email}</p>
    </div>
  );
};

export default StateDashboard;
