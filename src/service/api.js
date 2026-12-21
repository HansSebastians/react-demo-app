const URL = "https://jsonplaceholder.typicode.com/posts";

export async function getData() {
  const res = await fetch(URL);
  if (!res.ok) throw new Error("Failed to fetch data");
  return res.json();
}

export async function getDetailById(id) {
  const res = await fetch(`${URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch data");
  return res.json();
}
