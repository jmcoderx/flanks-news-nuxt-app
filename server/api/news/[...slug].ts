export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const base = config.public.newsApiBase;
  const reqUrl = new URL(event.node.req.url || '', 'http://localhost:3000');
  const segments = reqUrl.pathname.split('/');
  const slug = segments.pop() || '1';
  const apiUrl = new URL(`${base}/${slug}`);
  reqUrl.searchParams.forEach((value, key) => {
    apiUrl.searchParams.set(key, value);
  });
  return await $fetch(apiUrl.toString());
});