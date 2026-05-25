# Travelgram Demo Local

Esta demo valida el loop principal del MVP:

Influencer se une a Travelgram -> fan acepta usar Travelgram -> fan participa -> backend suma millas -> wallet e indicadores se actualizan.

## Archivos principales

- `server.js`: servidor local para ejecutar con Node.js normal.
- `server.mjs`: servidor equivalente usado por Codex en este entorno.
- `api/`: funciones serverless para Vercel.
- `public/index.html`: cliente web responsive.
- `public/styles.css`: estilos de la demo.
- `public/app.js`: logica del cliente.
- `.env.local`: configuracion local de Supabase.
- `supabase_schema.sql`: tablas, politicas demo y datos iniciales para Supabase.
- `vercel.json`: configuracion minima de despliegue.
- `TRAVELGRAM_PROJECT_MASTER.md`: documento maestro de producto.

## Como probar

Abrir:

```text
http://localhost:3000/
```

Flujo recomendado:

1. Entrar en `Instagram fake`.
2. Pulsar `Quiero usar Travelgram`.
3. En `Fan app`, pulsar `Like`, `Comentar` o `Reto`.
4. Ver la wallet subir.
5. Entrar en `Influencer` y revisar metricas.
6. Crear una campana demo.

## Si se ejecuta fuera de Codex

Con Node.js instalado:

```bash
node server.js
```

Luego abrir `http://localhost:3000/`.

## Que esta fakeado

- Login real.
- Instagram/Meta OAuth.
- Likes reales de Instagram.
- Aerolineas.
- Canje real de millas.
- Persistencia en base de datos.

## Supabase

Para activar persistencia real:

1. Abrir Supabase.
2. Ir a `SQL Editor`.
3. Copiar y ejecutar el contenido de `supabase_schema.sql`.
4. Reiniciar el servidor local.
5. Abrir `http://localhost:3000/api/demo` y comprobar que devuelve `"source":"supabase"`.

Si devuelve `"source":"memory"`, la demo sigue funcionando con fallback local. Las causas normales son:

- Las tablas todavia no se han creado.
- La anon key no tiene permisos por politicas RLS.
- El entorno local no tiene salida de red.

## Vercel

La demo esta preparada para desplegarse en Vercel como:

- frontend estatico desde `public/`
- API serverless desde `api/`
- base de datos en Supabase

Pasos recomendados:

1. Crear un repositorio GitHub para Travelgram.
2. Subir este proyecto al repositorio.
3. En Vercel, importar el repositorio.
4. En `Settings > Environment Variables`, crear:

```text
SUPABASE_URL=https://jjxqtowlkdazqdfjqvjl.supabase.co
SUPABASE_ANON_KEY=tu_anon_key
```

5. Desplegar.
6. Abrir la URL publica de Vercel.
7. Probar `https://tu-demo.vercel.app/api/demo`.

Si `/api/demo` devuelve `"source":"supabase"`, la demo esta usando base de datos real.

Si devuelve `"source":"memory"`, la web sigue funcionando pero esta usando fallback temporal. En Vercel eso suele indicar:

- variables de entorno no configuradas
- SQL de Supabase no ejecutado
- politicas RLS incompletas

## Siguiente paso tecnico

Convertir esta demo en una base de app real:

- Base de datos SQLite o PostgreSQL.
- Auth real.
- Persistencia de campanas, usuarios y ledger.
- Separacion clara entre fan, influencer y admin.
- Preparacion posterior para React Native/Expo y APK.
