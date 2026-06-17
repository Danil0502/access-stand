import { decrypt } from './crypto';
import type { User } from './user.types';

export async function getUserServer(): Promise<User | null> {
  const SESSION_FRONTEND = process.env.NEXT_PUBLIC_SESSION_FRONTEND ?? 'access_frontend';
  const isProd = process.env.NODE_ENV === 'production';

  try {
    // Динамически импортируем cookies и headers для избежания force-dynamic
    const { cookies, headers } = await import('next/headers');

    let payload = null;

    // Сначала пытаемся получить данные из cookie
    try {
      const cookieStore = await cookies();
      const cookie = cookieStore.get(SESSION_FRONTEND)?.value;

      if (cookie) {
        payload = await decrypt(cookie);

        if (payload) {
          const now = Math.floor(Date.now() / 1000);
          // Используем небольшой буфер для проверки истечения токена (5 секунд)
          const bufferTime = 5;
          if (payload.exp && Number(payload.exp) > (now + bufferTime)) {
            // Токен валиден, используем его
            const fullName = typeof payload.fullName === 'string' ? payload.fullName : null;
            const email = typeof payload.email === 'string' ? payload.email : null;
            const roles = Array.isArray(payload.roles) ? payload.roles : [];

            if (fullName && email) {
              if (!isProd) {
                console.log('--- getUserServer: Success (from cookie) ---');
                console.log('fullName:', fullName);
                console.log('roles count:', roles.length);
              }
              return { fullName, email, roles };
            }
          } else if (!isProd) {
            console.log('--- getUserServer: Token expired ---');
            console.log('exp:', payload.exp, 'now:', now, 'buffer:', bufferTime);
          }
        }
      }
    } catch {
      // Cookies недоступны в статическом контексте, это нормально
      if (!isProd) {
        console.log('--- getUserServer: Cookies not available in static context ---');
      }
    }

    // Если токен отсутствует, невалиден или истек, проверяем заголовки от middleware
    try {
      const headerStore = await headers();
      const userDataHeader = headerStore.get('x-user-data');

      if (userDataHeader) {
        try {
          const decodedData = Buffer.from(userDataHeader, 'base64').toString('utf-8');
          const headerPayload = JSON.parse(decodedData);
          const fullName = typeof headerPayload.fullName === 'string' ? headerPayload.fullName : null;
          const email = typeof headerPayload.email === 'string' ? headerPayload.email : null;
          const roles = Array.isArray(headerPayload.roles) ? headerPayload.roles : [];

          if (fullName && email) {
            if (!isProd) {
              console.log('--- getUserServer: Success (from header) ---');
              console.log('fullName:', fullName);
              console.log('roles count:', roles.length);
            }
            return { fullName, email, roles };
          }
        } catch (headerError) {
          if (!isProd) {
            console.log('--- getUserServer: Failed to parse header data ---');
            console.log('Error:', headerError);
          }
        }
      }
    } catch {
      // Headers недоступны в статическом контексте, это нормально
      if (!isProd) {
        console.log('--- getUserServer: Headers not available in static context ---');
      }
    }

    if (!isProd) {
      console.log('--- getUserServer: No valid user data found, returning null (client will handle auth) ---');
    }

    return null;
  } catch (error) {
    if (!isProd) {
      console.log('--- getUserServer: Unexpected error ---');
      console.log('Error:', error);
    }
    return null;
  }
}
