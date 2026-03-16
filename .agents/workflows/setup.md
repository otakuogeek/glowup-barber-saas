---
description: Configuración inicial del proyecto - instalar dependencias y configurar base de datos
---
# Configuración Inicial del Proyecto

// turbo-all

## Pasos

1. Instalar dependencias del monorepo:
```bash
npm install
```

2. Copiar el archivo de variables de entorno:
```bash
Copy-Item ".env.example" -Destination ".env"
```

3. Editar `.env` con tus credenciales reales (base de datos, OAuth, etc.)

4. Iniciar los servicios de Docker (MySQL + Redis):
```bash
docker compose up -d
```

5. Generar el cliente de Prisma:
```bash
npx prisma generate --schema=packages/database/prisma/schema.prisma
```

6. Ejecutar migraciones de base de datos:
```bash
npx prisma migrate dev --schema=packages/database/prisma/schema.prisma --name inicio
```

7. (Opcional) Poblar la base de datos con datos de prueba:
```bash
npx prisma db seed --schema=packages/database/prisma/schema.prisma
```

8. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

## Verificación

Después de completar los pasos, verifica que:
- La API está corriendo en http://localhost:4000
- El frontend está corriendo en http://localhost:3000
- La base de datos tiene las tablas creadas
