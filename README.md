<p align="center">
  <img src="public/images/argatec-logo-dorado.png" alt="Logo de Argatec" width="180" />
</p>

<h1 align="center">Argatec</h1>

<p align="center">
  Sitio web oficial de Argatec, empresa costarricense de soluciones en seguridad electrónica.
</p>

---

## Acerca del proyecto

Este repositorio contiene el sitio web de Argatec, donde se presentan los servicios, proyectos, equipo de trabajo y medios de contacto de la empresa.

Argatec ofrece soluciones como:

- Videovigilancia (CCTV y cámaras IP)
- Sistemas de alarma e intrusión
- Control de acceso
- Cercas eléctricas
- Intercomunicadores
- Redes y cableado estructurado
- Consultoría en seguridad

## Páginas del sitio

| Ruta         | Descripción                              |
| ------------ | ---------------------------------------- |
| `/`          | Página de inicio                         |
| `/nosotros`  | Historia, misión, visión, valores y equipo |
| `/servicios` | Servicios que ofrece Argatec             |
| `/proyectos` | Galería de proyectos realizados          |
| `/blog`      | Noticias y eventos                       |
| `/contacto`  | Formulario y datos de contacto           |

## Tecnologías

- [Next.js](https://nextjs.org) (App Router)
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Vercel](https://vercel.com) para el despliegue

## Instalación

Clonar el repositorio e instalar las dependencias:

```bash
git clone https://github.com/ManuelJG1999/Argatec.git
cd Argatec
pnpm install
```

Iniciar el servidor de desarrollo:

```bash
pnpm dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Scripts disponibles

| Comando      | Descripción                          |
| ------------ | ------------------------------------ |
| `pnpm dev`   | Inicia el servidor de desarrollo     |
| `pnpm build` | Genera la versión de producción      |
| `pnpm start` | Ejecuta la versión de producción     |
| `pnpm lint`  | Revisa el código con el linter       |

## Estructura del proyecto

```
app/          Páginas y rutas del sitio
components/   Componentes reutilizables
hooks/        Hooks personalizados
public/       Imágenes, videos y archivos estáticos
```

## Despliegue

El sitio se despliega automáticamente en Vercel con cada cambio en la rama `main`.

---

<p align="center">
  <img src="public/images/golden-shield-logo.png" alt="Escudo de Argatec" width="60" />
  <br />
  <sub>&copy; Argatec. Todos los derechos reservados.</sub>
</p>
