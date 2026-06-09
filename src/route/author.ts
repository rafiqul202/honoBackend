import { sValidator } from "@hono/standard-validator";
import { Hono } from "hono";
import z from "zod";

const authors: { id: string; name: string; birthday?: Date | null }[] = [
  {
    id: "1",
    name: "hasan",
    birthday: new Date(),
  },
  {
    id: "2",
    name: "rafiqul",
  },
];

const app = new Hono();
app.get("/", (c) => {
  return c.json(authors);
});

const crateAuthorSchema = z.object({
  name: z.string().min(2),
  birthday: z.coerce.date().optional(),
});

const updateAuthorSchema = z.object({
  name: z.string().min(2).optional(),
  birthday: z.coerce.date().nullable().optional(),
});

app.get("/:id", (c) => {
  const id = c.req.param("id");
  const author = authors.filter((a) => a.id === id);
  if (author == null) {
    return c.json({ error: "Author not found" }, 404);
  }
  return c.json(author);
});
app.post("/", sValidator("json", crateAuthorSchema), (c) => {
  const data = c.req.valid("json");
  const author = {
    id: crypto.randomUUID(),
    ...data,
  };
  authors.push(author);
  return c.json(author, 201);
});
app.put("/:id", sValidator("json", updateAuthorSchema), (c) => {
  const id = c.req.param("id");
  const data = c.req.valid("json");
  const author = authors.find((a) => a.id === id);
  if (author == null) {
    return c.json({ error: "Author not found" });
  }
  if (data.name !== undefined) {
    author.name = data.name;
  }
  if (data.birthday !== undefined) {
    author.birthday = data.birthday;
  }

  return c.json(author, 201);
});
app.delete("/:id",  (c) => {
  const id = c.req.param("id");

  const index = authors.indexOf((a) => a.id === id);
  if (index == -1) {
    return c.json({ error: "Author not found" });
  }

  authors.splice(index, 1);
  return c.body(null, 204);
});

export default app;
