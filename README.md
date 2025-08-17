# 🤖 ChatGPT Twitch API

API para conectar Nightbot con ChatGPT en Twitch. Permite a los usuarios hacer preguntas a ChatGPT directamente desde el chat de Twitch usando el comando `!gpt`.

## 🚀 Características

- ✅ **ChatGPT real** - Usa la API oficial de OpenAI
- ✅ **Respuestas inteligentes** - Basadas en el contexto
- ✅ **Nombres divertidos** - Genera nombres aleatorios para las respuestas
- ✅ **Optimizado para crypto** - Especializado en criptomonedas y blockchain
- ✅ **Fácil configuración** - Listo para usar con Nightbot
- ✅ **Gratuito** - Despliegue gratuito en Render.com

## 🎮 Configuración para Nightbot

**Nombre:** `gpt`
**Mensaje:** `$(urlfetch https://tu-api.onrender.com/chatgpt?query=$(query)&user=$(user))`
**Cooldown:** `30`
**User Level:** `Everyone`

## 🔧 Instalación

### Opción 1: Render.com (Recomendada)

1. **Fork este repositorio** en GitHub
2. **Ve a https://render.com**
3. **Crea una cuenta gratuita**
4. **Crea un nuevo "Web Service"**
5. **Conecta tu repositorio de GitHub**
6. **Configura las variables de entorno:**
   - `OPENAI_API_KEY`: Tu clave de API de OpenAI
7. **Despliega y obtén tu URL pública**

### Opción 2: Local

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/chatgpt-twitch-api.git
cd chatgpt-twitch-api

# Instalar dependencias
npm install

# Configurar variables de entorno
echo "OPENAI_API_KEY=tu_clave_aqui" > .env

# Iniciar servidor
npm start
```

## 📋 Variables de Entorno

- `OPENAI_API_KEY`: Tu clave de API de OpenAI (obligatoria)
- `PORT`: Puerto del servidor (opcional, por defecto 3000)

## 🔗 Endpoints

- `GET /` - Información de la API
- `GET /test` - Prueba de conectividad
- `GET /chatgpt?query=pregunta&user=usuario` - Endpoint principal para Nightbot

## 💡 Uso

Una vez desplegado, los usuarios pueden usar en tu chat de Twitch:

```
!gpt ¿Qué es Bitcoin?
!gpt ¿Cómo funciona Ethereum?
!gpt ¿Qué son los NFTs?
```

## ⚠️ Requisitos

- **API key de OpenAI** con créditos disponibles
- **Cuenta de Nightbot** configurada en Twitch
- **Repositorio de GitHub** para el despliegue

## 🛠️ Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **OpenAI API** - Integración con ChatGPT
- **Render.com** - Plataforma de despliegue

## 📝 Licencia

MIT License - Libre para uso personal y comercial.

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**¡Disfruta de ChatGPT en tu stream de Twitch!** 🎉
