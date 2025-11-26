export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const base = config.public.newsApiBase;
  const reqUrl = new URL(event.node.req.url || '', 'http://localhost:3000');
  const apiUrl = new URL(`${base}/search`);
  reqUrl.searchParams.forEach((value, key) => {
    apiUrl.searchParams.set(key, value);
  });
  const data = await $fetch(apiUrl.toString());
  return data;
});