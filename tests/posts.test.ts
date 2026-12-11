import { describe, expect, it } from "vitest";
import { countPostsByAuthor, createPost, getPostsByAuthor } from "../src/posts";

describe("createPost", () => {
  it("returns a post with an id and a timestamp", () => {
    const post = createPost({
      title: "Hello",
      body: "First post",
      authorId: 1,
      tags: ["intro", "tdd"],
    });

    expect(post).toMatchObject({ title: "Hello", body: "First post", authorId: 1 });
    expect(post.id).toBeDefined();
    expect(post.createdAt).toBeDefined();
    expect(post.tags).toContain("tdd");
    expect(post.tags).toHaveLength(2);
  });

  it("defaults tags to an empty array", () => {
    const post = createPost({ title: "No tags", body: "...", authorId: 1 });

    expect(post.tags).toEqual([]);
  });
});

describe("getPostsByAuthor", () => {
  const posts = [
    createPost({ title: "A1", body: "...", authorId: 1 }),
    createPost({ title: "B1", body: "...", authorId: 2 }),
    createPost({ title: "A2", body: "...", authorId: 1 }),
  ];

  it("returns only that author's posts", () => {
    const result = getPostsByAuthor(posts, 1);

    expect(result).toHaveLength(2);
    expect(result).toContainEqual(expect.objectContaining({ title: "A1" }));
    expect(result).toContainEqual(expect.objectContaining({ title: "A2" }));
  });

  it("returns an empty array for an author with no posts", () => {
    expect(getPostsByAuthor(posts, 99)).toEqual([]);
  });
});

describe("countPostsByAuthor", () => {
  const posts = [
    createPost({ title: "A1", body: "...", authorId: 1 }),
    createPost({ title: "A2", body: "...", authorId: 1 }),
  ];

  it("counts the author's posts", () => {
    expect(countPostsByAuthor(posts, 1)).toBeGreaterThan(0);
    expect(countPostsByAuthor(posts, 1)).toBe(2);
  });

  it("returns 0 for an author with no posts", () => {
    expect(countPostsByAuthor(posts, 99)).toBe(0);
  });
});