export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
};

export type UserProfile = Pick<User, "id" | "name" | "email">;

export type UserUpdate = Partial<User>;
