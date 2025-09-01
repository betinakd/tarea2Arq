# RPG Game Backend API

Un backend completo para un juego RPG desarrollado en Node.js con TypeScript, que incluye sistema de jugadores, recursos, crafteo e inventario.

## 🚀 Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **TypeScript** - Superset tipado de JavaScript
- **Express.js** - Framework web para Node.js
- **Jest** - Framework de testing
- **ts-jest** - Transformador TypeScript para Jest
- **dotenv** - Gestión de variables de entorno

## 📋 Características

- ✅ Sistema de jugadores con niveles y experiencia
- ✅ Recolección de recursos en diferentes ubicaciones
- ✅ Sistema de crafteo con materiales y recetas
- ✅ Gestión de inventario
- ✅ Arquitectura en capas (Controllers, Services, Repositories)
- ✅ Patrón Singleton para repositorios en memoria
- ✅ Manejo de errores centralizado
- ✅ Tests unitarios completos
- ✅ API RESTful

## 🛠️ Instalación

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de instalación

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/betinakd/tarea2Arq.git
   cd tarea2arq
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno:**
   ```bash
   cp .env.example .env
   ```

   Edita el archivo `.env` con tus configuraciones:
   ```env
   PORT=3000
   NODE_ENV=development
   ```

4. **Compila el proyecto:**
   ```bash
   npm run build
   ```

5. **Ejecuta el servidor:**
   ```bash
   npm start
   ```

   O para desarrollo con recarga automática:
   ```bash
   npm run dev
   ```

## 🏗️ Arquitectura del Proyecto

```
tarea2arq/
├── controllers/          # Controladores de la API
│   ├── craft.ts         # Controlador de crafteo
│   ├── player.ts        # Controlador de jugadores
│   └── resource.ts      # Controlador de recursos
├── models/              # Modelos de datos
│   ├── inventoryItem.ts # Modelo de ítems del inventario
│   ├── location.ts      # Modelo de ubicaciones
│   ├── player.ts        # Modelo de jugador
│   ├── recipe.ts        # Modelo de recetas
│   └── skills.ts        # Modelo de habilidades
├── repositories/        # Capa de datos (patrón Repository)
│   ├── playerRepository.ts
│   ├── resourceRepository.ts
│   └── recipeRepository.ts
├── routes/              # Definición de rutas
│   ├── craftRoutes.ts
│   ├── playerRoutes.ts
│   └── resourceRoutes.ts
├── services/            # Lógica de negocio
│   ├── craftService.ts
│   ├── playerService.ts
│   └── resourceService.ts
├── middelwares/         # Middlewares personalizados
│   └── error.ts         # Manejo de errores
├── utils/               # Utilidades
│   └── ApiError.ts      # Clase de error personalizada
├── tests/               # Archivos de test
│   ├── *.test.ts
├── .env                 # Variables de entorno
├── .env.example         # Ejemplo de variables de entorno
├── index.ts             # Punto de entrada de la aplicación
├── jest.config.js       # Configuración de Jest
├── package.json         # Dependencias y scripts
├── tsconfig.json        # Configuración de TypeScript
└── README.md            # Este archivo
```

## 📚 API Endpoints

### Jugadores (Players)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/players` | Crear un nuevo jugador |
| `GET` | `/players/:id` | Obtener información de un jugador |
| `PUT` | `/players/:id` | Actualizar información de un jugador |
| `DELETE` | `/players/:id` | Eliminar un jugador |
| `GET` | `/players/:id/inventory` | Obtener inventario del jugador |
| `DELETE` | `/players/:id/inventory/:itemId` | Eliminar ítem del inventario |

### Recursos (Resources)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/locations` | Obtener todas las ubicaciones disponibles |
| `POST` | `/players/:id/gather` | Recolectar recursos en una ubicación |

### Crafteo (Crafting)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/recipes` | Obtener todas las recetas disponibles |
| `POST` | `/players/:id/craft` | Craftear un ítem usando una receta |
| `GET` | `/players/:id/recipes` | Obtener recetas aprendibles del jugador |

## 🧪 Testing

### Ejecutar Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch (re-ejecuta automáticamente al cambiar archivos)
npm run test:watch
```

### Cobertura de Tests

El proyecto incluye tests unitarios para:
- **Servicios**: Lógica de negocio (PlayerService, ResourceService, CraftService)
- **Repositorios**: Capa de datos (PlayerRepository, ResourceRepository, RecipeRepository)
- **Controladores**: Endpoints de la API

**Total de tests**: 25 tests distribuidos en 6 suites de testing

## 📖 Uso Básico

### 1. Crear un Jugador

```bash
POST /players
Content-Type: application/json

{
  "name": "Arthas",
  "level": 1,
  "experience": 0,
  "skills": {
    "mining": 1,
    "woodcutting": 1,
    "crafting": 1
  },
  "inventory": []
}
```

### 2. Ver Ubicaciones Disponibles

```bash
GET /locations
```

### 3. Recolectar Recursos

```bash
POST /players/{playerId}/gather
Content-Type: application/json

{
  "name": "Bosque",
  "type": "Tala",
  "resources": ["Madera de Roble", "Madera de Pino", "Arce Raro"]
}
```

### 4. Ver Recetas Disponibles

```bash
GET /recipes
```

### 5. Craftear un Ítem

```bash
POST /players/{playerId}/craft
Content-Type: application/json

{
  "recipeId": "uuid-de-la-receta"
}
```

## 🎮 Sistema de Juego

### Ubicaciones Disponibles

1. **Bosque** (Tala)
   - Madera de Roble
   - Madera de Pino
   - Arce Raro

2. **Mina** (Minería)
   - Mineral de Hierro
   - Mineral de Cobre
   - Gemas Raras

3. **Cantera** (Minería)
   - Piedra
   - Mármol
   - Cristal

### Recetas de Crafteo

- **Espada de Madera**: 5 Madera de Roble → 1 Espada de Madera (+10 EXP)
- **Casco de Hierro**: 3 Mineral de Hierro + 1 Piedra → 1 Casco de Hierro (+20 EXP)
- **Anillo de Gema**: 1 Gema Rara + 2 Mineral de Cobre → 1 Anillo Mágico (+30 EXP)
- **Espada de Madera de Roble**: 1 Madera de Roble → 1 Espada de Madera de Roble (+30 EXP)

## 🔧 Scripts Disponibles

```bash
# Iniciar servidor en modo desarrollo
npm run dev

# Ejecutar tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Compilar TypeScript
npm run build

# Iniciar servidor compilado
npm start
```

## 🐛 Manejo de Errores

La aplicación incluye un sistema centralizado de manejo de errores:

- **400 Bad Request**: Datos inválidos o faltantes
- **404 Not Found**: Recurso no encontrado
- **500 Internal Server Error**: Error del servidor

Los errores se manejan a través de middlewares personalizados que devuelven respuestas JSON estructuradas.

## 📊 Patrón de Arquitectura

### Arquitectura en Capas

1. **Routes**: Definición de endpoints y validación básica
2. **Controllers**: Manejo de requests/responses HTTP
3. **Services**: Lógica de negocio y validaciones
4. **Repositories**: Acceso a datos (patrón Repository con Singleton)

### Patrón Singleton

Los repositorios implementan el patrón Singleton para asegurar que todos los servicios compartan la misma instancia de datos en memoria.

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia ISC. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Si tienes preguntas o encuentras problemas:

1. Revisa los [issues](https://github.com/betinakd/tarea2Arq/issues) existentes
2. Crea un nuevo issue si es necesario
3. Contacta al maintainer del proyecto

---

</content>
<parameter name="filePath">c:\Users\Betin\OneDrive\Escritorio\tarea2Arq\README.md
