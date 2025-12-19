export type dashboardItemsType = 'profile' | 'setting' | 'state';

export type InputFormType = {
  id?: 'text' | 'password' | 'email';
  label?: string;
  placeholder?: string;
  type: 'text' | 'password' | 'email';
  name?: 'name' | 'password' | 'email';
};

export interface UserData {
  name: string;
  email: string;
  role: string;
}
