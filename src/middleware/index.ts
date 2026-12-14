import { env } from 'cloudflare:workers';
import { defineMiddleware } from 'astro:middleware';
import { verifySession } from '@/lib/session';

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies, redirect, request } = context;

  if (!import.meta.env.DEV) {
    const token = cookies.get('auth_token')?.value;
    const password = env.SITE_PASSWORD;
    const hasValidSession = token && password ?
      await verifySession(token, password)
      :
      false;

    const isLoginPage = url.pathname === '/login';

    if (!isLoginPage && !hasValidSession) {
      const next = `${url.pathname}${url.search}`;
      return redirect(`/login?next=${encodeURIComponent(next)}`);
    }
  }

  const response = await next();
  const acceptsHtml = request.headers.get('accept')?.toLowerCase().includes('text/html');

  if (response.status === 404 && acceptsHtml) {
    return redirect('/');
  }

  try {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noimageindex');
    return response;
  } catch (error) {
    const newHeaders = new Headers(response.headers);
    newHeaders.set('X-Robots-Tag', 'noindex, nofollow, noimageindex');
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders,
    });
  }
});
