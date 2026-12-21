const URL = "https://jsonplaceholder.typicode.com/posts";

export async function getData() {
  const res = await fetch(URL);
  return res.json();
}

export async function getDetailById(id) {
  const res = await fetch(`${URL}/${id}`);
  console.log(res);
  return res.json();
}
