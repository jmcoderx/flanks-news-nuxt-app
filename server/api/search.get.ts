export default defineEventHandler(async (event) => {
  const reqUrl = new URL(event.node.req.url || '', 'http://localhost:3000');
  const apiUrl = new URL('http://localhost:4000/search');
  reqUrl.searchParams.forEach((value, key) => {
    apiUrl.searchParams.set(key, value);
  });
  const data = await $fetch(apiUrl.toString());
  return data;
});