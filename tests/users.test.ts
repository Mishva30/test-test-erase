import { describe, expect, it } from "vitest";
import {
  addSkill,
  createUser,
  filterUsersByCountry,
  findUserByEmail,
  formatUser,
} from "../src/users";

describe("createUser", () => {
  it("returns a full user object with defaults", () => {
    const user = createUser({ name: "Alice", email: "alice@example.com" });

    expect(user).toEqual({
      id: expect.any(Number),
      name: "Alice",
      email: "alice@example.com",
      address: { city: null, country: null },
      skills: [],
      avatar: null,
    });
  });

  it("keeps the nested address", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      address: { city: "Paris", country: "France" },
    });

    expect(user).toHaveProperty("address.city", "Paris");
    expect(user).toHaveProperty("address.country", "France");
  });

  it("gives each user a different id", () => {
    const a = createUser({ name: "A", email: "a@x.com" });
    const b = createUser({ name: "B", email: "b@x.com" });

    expect(a.id).not.toBe(b.id);
  });
});

describe("formatUser", () => {
  it("keeps only id, name and email", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      skills: ["JavaScript"],
    });
    const formatted = formatUser(user);

    expect(formatted).toMatchObject({ name: "Alice", email: "alice@example.com" });
    expect(formatted).toHaveProperty("id");
    expect(formatted).not.toHaveProperty("skills");
    expect(formatted).not.toHaveProperty("address");
  });
});

describe("addSkill", () => {
  it("adds the skill to the user's skills", () => {
    const user = createUser({ name: "Alice", email: "alice@example.com" });
    const updated = addSkill(user, "JavaScript");

    expect(updated.skills).toContain("JavaScript");
    expect(updated.skills).toHaveLength(1);
  });

  it("does not change the original user", () => {
    const user = createUser({ name: "Alice", email: "alice@example.com" });
    addSkill(user, "JavaScript");

    expect(user.skills).toHaveLength(0);
  });
});

describe("findUserByEmail", () => {
  const users = [
    createUser({ name: "Alice", email: "alice@example.com" }),
    createUser({ name: "Bob", email: "bob@example.com" }),
  ];

  it("returns the matching user", () => {
    expect(findUserByEmail(users, "bob@example.com")).toMatchObject({ name: "Bob" });
  });

  it("returns null when no user matches", () => {
    expect(findUserByEmail(users, "ghost@example.com")).toBeNull();
  });
});

describe("filterUsersByCountry", () => {
  const users = [
    createUser({ name: "Alice", email: "a@x.com", address: { country: "France" } }),
    createUser({ name: "Bob", email: "b@x.com", address: { country: "Spain" } }),
    createUser({ name: "Carol", email: "c@x.com", address: { country: "France" } }),
  ];

  it("returns only the users from that country", () => {
    const french = filterUsersByCountry(users, "France");

    expect(french).toHaveLength(2);
    expect(french).toContainEqual(expect.objectContaining({ name: "Alice" }));
    expect(french).toContainEqual(expect.objectContaining({ name: "Carol" }));
  });

  it("returns an empty array when nobody matches", () => {
    expect(filterUsersByCountry(users, "Italy")).toHaveLength(0);
  });
});