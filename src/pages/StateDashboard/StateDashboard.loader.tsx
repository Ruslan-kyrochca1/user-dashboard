import axios from 'axios';

export const stateDashboardLoader = async () => {
  try {
    const response = await axios('https://jsonplaceholder.typicode.com/users/1');
    const data = response.data;
    return data;
  } catch (error) {
    console.error('Ошибка при полученгии данных юзера: ', error);
    throw error;
  }
};
