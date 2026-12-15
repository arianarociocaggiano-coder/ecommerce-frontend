# FinariOk · Tienda de cursos

Tercera entrega del proyecto integrador. Conserva las páginas de inicio, catálogo, detalle, contacto y equipo. Usa React 18, Router 6, React Hook Form, Axios y Vite. El formulario de contacto sigue siendo una demostración de la etapa anterior.

## Inicio en Windows

Usá Node.js 22 o 24 con npm. Primero iniciá el proyecto ecommerce-backend y cargá los datos iniciales. Abrí otra terminal PowerShell en esta carpeta.

~~~powershell
npm ci
Copy-Item .env.example .env
npm run dev
~~~

Abrí [FinariOk](http://localhost:5173). Si cambiás la dirección de la API, actualizá VITE_BACKEND_URL sin incluir /api ni la barra final y reiniciá Vite. Ninguna clave privada debe llevar el prefijo VITE_.

## Recorrido para la corrección

1. Entrá a /products, filtrá por categoría y agregá dos veces el mismo curso. En /cart comprobá el contador, la cantidad, el subtotal y el total. Probá quitar y vaciar.
2. Sin sesión, /admin redirige al login. Desde el carrito, al ingresar volvés a la compra. Desde el menú, al ingresar volvés al inicio.
3. Con cliente@cliente.com y la clave de prueba 1234, verificá que /admin/users vuelva al inicio. Finalizar compra crea la orden y pide una preferencia a la API. La clave de la tienda no sirve para Mercado Pago. Usá una cuenta compradora de prueba de la pasarela.
4. Si falla la preferencia, el carrito sigue disponible. Si se obtiene una URL de pago, se limpia y el navegador sale a Checkout Pro. Las páginas /payment/success, /payment/failure y /payment/pending consultan la orden al volver. La aprobación depende de la confirmación del servidor.
5. Cerrá sesión e ingresá con admin@admin.com y 1234. En Admin Productos podés crear categorías y cursos, cambiar imágenes, precios y cupos. En Admin Usuarios podés administrar perfiles, avatares y roles. Solo usá esas cuentas en una base académica aislada.

## Publicación

Ejecutá npm run build. En Render elegí Static Site, usá npm ci && npm run build y publicá dist. Configurá VITE_BACKEND_URL con el origen HTTPS de la API antes de compilar. Agregá una regla de reescritura de /* hacia /index.html para que funcionen las recargas y los retornos del pago. Pasá la URL pública del sitio a FRONTEND_URL del backend.

Para un repositorio nuevo, con Git y GitHub CLI autenticado, ejecutá desde esta carpeta tras revisar los archivos preparados.

~~~powershell
git init -b main
git add .
git status --short
git commit -m "FinariOk - tienda React y Checkout Pro"
gh repo create ecommerce-frontend --public --source=. --remote=origin --push
~~~
