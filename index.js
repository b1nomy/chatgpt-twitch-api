#!/usr/bin/env node

/**
 * 🤖 API PÚBLICA para conectar Nightbot con ChatGPT
 * 
 * Archivo principal para despliegue en Render.com
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

console.log('🚀 INICIANDO API DE CHATGPT PARA TWITCH');
console.log('='.repeat(50));

// Verificar configuración
console.log('🔧 Verificando configuración...');

if (!process.env.OPENAI_API_KEY) {
    console.error('❌ Error: OPENAI_API_KEY no está configurada');
    console.log('📝 Ve a https://platform.openai.com/api-keys y obtén tu clave');
    console.log('🔧 Luego agrega tu clave en Render.com como variable de entorno');
    process.exit(1);
}

console.log('✅ API Key configurada');
console.log('✅ Dependencias verificadas');

const app = express();
const PORT = process.env.PORT || 3000; // Render.com usa PORT automáticamente

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Función para generar nombre divertido
function generateFunnyName() {
    const funnyNames = [
        'CryptoMaster', 'BlockchainBot', 'DeFiDude', 'NFTNinja',
        'BitcoinBuddy', 'EthereumExpert', 'CryptoGuru', 'TokenTitan',
        'ChainChampion', 'DigitalDynamo', 'CryptoWizard', 'BlockchainBard'
    ];
    return funnyNames[Math.floor(Math.random() * funnyNames.length)];
}

// Función para generar respuesta de ChatGPT
async function generateChatGPTResponse(question) {
    try {
        console.log(`🤖 Enviando pregunta a ChatGPT: ${question}`);
        
        const response = await axios.post('https://api.openai.com/v1/chat/completions', {
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: 'Eres un experto en criptomonedas y blockchain. Responde de manera clara, concisa y útil. Máximo 200 caracteres. Sé amigable y educativo. Responde en español.'
                },
                {
                    role: 'user',
                    content: question
                }
            ],
            max_tokens: 150,
            temperature: 0.7
        }, {
            headers: {
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
                'Content-Type': 'application/json'
            },
            timeout: 15000
        });

        const answer = response.data.choices[0].message.content.trim();
        console.log(`✅ Respuesta de ChatGPT: ${answer}`);
        return answer;
        
    } catch (error) {
        console.error('❌ Error con ChatGPT:', error.message);
        
        if (error.response?.status === 429) {
            return 'API key sin créditos. Recarga créditos en OpenAI o crea una nueva clave.';
        } else if (error.response?.status === 401) {
            return 'API key inválida. Verifica tu clave de OpenAI.';
        } else {
            return 'Error de conexión. Verifica tu API key y conexión a internet.';
        }
    }
}

// Endpoint principal para Nightbot
app.get('/chatgpt', async (req, res) => {
    try {
        const { query, user } = req.query;
        
        if (!query) {
            return res.status(400).json({
                error: 'Falta la pregunta (query)',
                usage: 'GET /chatgpt?query=tu_pregunta&user=nombre_usuario'
            });
        }

        console.log(`🤖 Pregunta de ${user || 'usuario'}: ${query}`);

        // Generar nombre divertido y respuesta
        const funnyName = generateFunnyName();
        const chatGPTResponse = await generateChatGPTResponse(query);

        // Formatear respuesta para Nightbot
        const response = `[${funnyName}] ${chatGPTResponse}`;
        
        console.log(`✅ Respuesta final: ${response}`);
        
        res.json({
            success: true,
            response: response,
            user: user || 'usuario',
            question: query,
            author: funnyName
        });

    } catch (error) {
        console.error('❌ Error en endpoint /chatgpt:', error);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: error.message
        });
    }
});

// Endpoint de prueba
app.get('/test', (req, res) => {
    res.json({
        status: 'OK',
        message: 'API de ChatGPT funcionando correctamente',
        timestamp: new Date().toISOString(),
        config: {
            port: PORT,
            apiKeyConfigured: !!process.env.OPENAI_API_KEY
        },
        endpoints: {
            '/chatgpt': 'GET /chatgpt?query=tu_pregunta&user=nombre_usuario',
            '/test': 'GET /test - Prueba de conectividad'
        }
    });
});

// Endpoint raíz
app.get('/', (req, res) => {
    res.json({
        message: '🤖 API de ChatGPT para Twitch',
        version: '1.0.0',
        endpoints: {
            '/chatgpt': 'GET /chatgpt?query=tu_pregunta&user=nombre_usuario',
            '/test': 'GET /test - Prueba de conectividad'
        },
        configuracion: {
            'Para Nightbot': '$(urlfetch https://tu-api.onrender.com/chatgpt?query=$(query)&user=$(user))'
        }
    });
});

// Manejo de errores
app.use((error, req, res, next) => {
    console.error('❌ Error no manejado:', error);
    res.status(500).json({
        error: 'Error interno del servidor',
        message: error.message
    });
});

// Iniciar servidor
const server = app.listen(PORT, () => {
    console.log('🚀 API de ChatGPT iniciada exitosamente');
    console.log(`📡 Servidor corriendo en puerto: ${PORT}`);
    console.log(`🔗 Endpoint para Nightbot: /chatgpt`);
    console.log(`🧪 Endpoint de prueba: /test`);
    console.log('✅ Listo para recibir peticiones de Nightbot');
    console.log('');
    console.log('🎮 CONFIGURACIÓN PARA NIGHTBOT:');
    console.log('='.repeat(50));
    console.log('1. Ve a https://nightbot.tv/');
    console.log('2. Inicia sesión con tu cuenta de Twitch');
    console.log('3. Ve a "Commands"');
    console.log('4. Crea un nuevo comando:');
    console.log('   - Nombre: gpt');
    console.log('   - Respuesta: $(urlfetch https://tu-api.onrender.com/chatgpt?query=$(query)&user=$(user))');
    console.log('   - Cooldown: 30 segundos');
    console.log('   - User Level: Everyone');
    console.log('');
    console.log('🎉 ¡Listo para usar ChatGPT en Twitch!');
});

module.exports = app;
