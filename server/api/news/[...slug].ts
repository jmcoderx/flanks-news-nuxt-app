
export default defineEventHandler(async (event) => {
  const reqUrl = new URL(event.node.req.url!, 'http://localhost:3000');
  const segments = reqUrl.pathname.split('/');
  const slug = segments.pop() || '1';
  const apiUrl = new URL(`http://localhost:4000/${slug}`);

  reqUrl.searchParams.forEach((value, key) => {
    apiUrl.searchParams.set(key, value)
  });

  return await $fetch(apiUrl.toString());
})