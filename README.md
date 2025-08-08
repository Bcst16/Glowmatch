# GlowMatch — Modo prueba (Stripe)

Este proyecto es una app de estilo con pago de $1 (prueba).

## 1) Instalar en tu compu
1. Abre esta carpeta en **Visual Studio Code**.
2. En la terminal escribe:
```
npm install
```

## 2) Variables de entorno (local)
Crea un archivo **.env.local** en la raíz con esto:
```
STRIPE_SECRET_KEY=sk_test_tu_clave
JWT_SECRET=cadena_larga_unica
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```
- `STRIPE_SECRET_KEY`: toma tu clave de **modo prueba** de Stripe.
- `JWT_SECRET`: inventa una frase larga (por seguridad).
- `NEXT_PUBLIC_BASE_URL`: deja tal cual para local.

## 3) Ejecutar en local
```
npm run dev
```
Abre: http://localhost:3000  
Paga con tarjeta de prueba **4242 4242 4242 4242** (fecha futura, CVC 123).

## 4) Subir a GitHub
En la terminal, estando en la carpeta del proyecto:
```
git init
git add .
git commit -m "Primera versión GlowMatch"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/Glowmatch.git
git push -u origin main
```

## 5) Subir a Vercel
1. Ve a **Vercel → New Project → Importa tu repo**.
2. En **Settings → Environment Variables** agrega esto en **Production y Preview**:
   - `STRIPE_SECRET_KEY` = tu `sk_test_...`
   - `JWT_SECRET` = la misma frase larga
   - `NEXT_PUBLIC_BASE_URL` = tu dominio, ej: `https://glowmatch.vercel.app`
3. Dale **Deploy** y espera a que termine.

## 6) Probar en línea
- Abre tu dominio (ej: `https://glowmatch.vercel.app`).
- Escribe tu correo → **Pagar $1** → usa la tarjeta de prueba.
- Si te manda a `/app`, ¡listo!

> Modo prueba: no se cobran pagos reales.
