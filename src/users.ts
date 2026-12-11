export interface Address {
  city: string | null;
  country: string | null;
}

export interface User {
  id: number;
  name: string;
  email: string;
  address: Address;
  skills: string[];
  avatar: string | null;
}

// Utility types: describe the input and output shapes from the User interface
export type CreateUserInput = Pick<User, "name" | "email"> & {
  address?: Partial<Address>;
  skills?: string[];
  avatar?: string | null;
};

export type PublicUser = Pick<User, "id" | "name" | "email">;

let nextId = 1;

export function createUser({
  name,
  email,
  address = {},
  skills = [],
  avatar = null,
}: CreateUserInput): User {
  return {
    id: nextId++,
    name,
    email,
    address: {
      city: address.city ?? null,
      country: address.country ?? null,
    },
    skills: [...skills],
    avatar,
  };
}

export function formatUser(user: User): PublicUser {
  return { id: user.id, name: user.name, email: user.email };
}

export function addSkill(user: User, skill: string): User {
  return { ...user, skills: [...user.skills, skill] };
}

export function findUserByEmail(users: User[], email: string): User | null {
  return users.find((u) => u.email === email) ?? null;
}

export function filterUsersByCountry(users: User[], country: string): User[] {
  return users.filter((u) => u.address.country === country);
}