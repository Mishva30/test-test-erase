export interface Post {
  id: number;
  title: string;
  body: string;
  authorId: number;
  tags: string[];
  createdAt: string;
}

// Utility type: everything the caller provides (id and createdAt are generated)
export type CreatePostInput = Omit<Post, "id" | "createdAt" | "tags"> & {
  tags?: string[];
};

let nextId = 1;

export function createPost({
  title,
  body,
  authorId,
  tags = [],
}: CreatePostInput): Post {
  return {
    id: nextId++,
    title,
    body,
    authorId,
    tags: [...tags],
    createdAt: new Date().toISOString(),
  };
}

export function getPostsByAuthor(posts: Post[], authorId: number): Post[] {
  return posts.filter((p) => p.authorId === authorId);
}

export function countPostsByAuthor(posts: Post[], authorId: number): number {
  return getPostsByAuthor(posts, authorId).length;
}