# 🎮 Cuestionarios Interactivos — Plataforma Interactiva de Evaluación en Tiempo Real

Aplicación web frontend construida con **React** y **Vite** que ofrece una experiencia gamificada en tiempo real para capacitaciones, talleres y aulas interactivas. Permite a un anfitrión proyectar preguntas en vivo mientras los participantes compiten desde sus propios dispositivos.

🔗 **Proyecto desplegado:** `[https://cuestionarios-interactivos.mooo.com]`  
🔗 **Repositorio Backend:** `[https://github.com/PacoZ2024/cuestionarios-interactivos-backend]`

---

## ✨ Funcionalidades

### 👨‍🏫 Vista de Anfitrión (Host)

- Creación y selección de cuestionarios personalizados.
- Generación de sala con código PIN visible para compartir con la audiencia.
- Lista de participantes conectados en tiempo real en la sala de espera (_Lobby_).
- Control del avance de preguntas, temporizador visual y podio final de ganadores.

### 📱 Vista de Participante (Player)

- Acceso rápido mediante PIN de sala y nombre de usuario (_nickname_), sin necesidad de registros complejos.
- Interfaz responsiva optimizada para teléfonos móviles y tabletas.
- Retroalimentación visual inmediata tras responder cada pregunta (acierto/error y puntos obtenidos).
- Visualización de posición actual en el ranking tras cada ronda.

---

## 🛠️ Stack Tecnológico

- **Librería Principal:** React.js (Hooks, gestión de estado reactivo y ciclos de vida)
- **Bundler:** Vite
- **Comunicación en Tiempo Real:** Socket.io-client
- **Estilos:** HTML5, CSS3 (Metodología **BEM** y **Responsive Design** _mobile-first_)
- **Enrutamiento:** React Router DOM

---

## 📁 Estructura del Proyecto

```text
src/
├── assets/          # Íconos, sonidos e imágenes estáticas
├── components/      # Componentes y vistas modulares con sus estilos BEM (Auth, Dashboard, Lobby y Game)
├── context/         # Gestión de estado global con React Context (sesión, sala y conexión Socket)
├── utils/           # Clientes API REST, gestión de autenticación/tokens (JWT) y validaciones
├── index.css        # Archivo raíz de estilos que importa normalize, fuentes y hojas BEM de cada componente
└── main.jsx         # Punto de entrada de la aplicación React (renderizado en DOM y BrowserRouter)
```

---

## ⚙️ Instalación y Ejecución Local

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/PacoZ2024/cuestionarios-interactivos-frontend.git
   cd [nombre-repo-frontend]
   ```

2. **Instalar dependencias:**

   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto apuntando a la URL de tu servidor backend:

   ```env
   VITE_API_URL=http://localhost:3000
   ```

4. **Ejecutar la aplicación en modo desarrollo:**
   ```bash
   npm run dev
   ```

---

## 📸 Capturas de Pantalla

### Pantalla de Inicio de Sesión

![Pantalla de inicio de sesión](./screenshots/Inicio-de-sesión.jpg)

### Pantalla de Preguntas con temporizador

![Vista de pregunta con temporizador](./screenshots/Pregunta-con-temporizador.jpg)

### Pantalla de Resultados

![Podio de resultados](./screenshots/Tabla-de-posiciones.jpg)

---

## 👨‍💻 Autor

**Francisco Zepeda** — Full Stack Developer

- **Portafolio:** [pacoz2024.github.io/portafolio](https://pacoz2024.github.io/portafolio/)
- **LinkedIn:** [linkedin.com/in/fcozepedadev](https://www.linkedin.com/in/fcozepedadev/)
- **GitHub:** [github.com/PacoZ2024](https://github.com/PacoZ2024)
