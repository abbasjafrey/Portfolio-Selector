import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import { establishedConcept } from './concepts/established'
import { globalConcept } from './concepts/global'
import { artisanConcept } from './concepts/artisan'

const app = new Hono()

// Enable CORS
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))
app.use('/assets/*', serveStatic({ root: './public' }))

// Create concept selection page content
const conceptSelectionPage = () => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ghulam Faruque Group - Concept Selection</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        <style>
            body { font-family: 'Inter', sans-serif; }
            .concept-card {
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .concept-card:hover {
                transform: translateY(-8px);
            }
        </style>
    </head>
    <body class="bg-gray-50">
        <div class="min-h-screen py-20">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <img src="https://gfg.com.pk/wp-content/uploads/2019/09/gfglogo-300x58.png" alt="GFG Logo" class="h-16 mx-auto mb-8">
                    <h1 class="text-5xl font-bold text-gray-900 mb-4">
                        Ghulam Faruque Group
                    </h1>
                    <p class="text-xl text-gray-600 mb-2">Corporate Portfolio Website Concepts</p>
                    <p class="text-sm text-gray-500">Select a concept to preview the homepage design</p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8">
                    <!-- Concept 1: The Established & Unwavering -->
                    <a href="/concept/established" class="concept-card block bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl">
                        <div class="h-48 bg-gradient-to-br from-green-800 to-blue-900"></div>
                        <div class="p-6">
                            <h2 class="text-2xl font-bold text-gray-900 mb-2">The Established & Unwavering</h2>
                            <p class="text-gray-600 mb-4">Conveys trust, legacy, and an unshakeable foundation built over decades.</p>
                            <div class="flex flex-wrap gap-2">
                                <span class="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">Timeless</span>
                                <span class="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">Authority</span>
                                <span class="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">Heritage</span>
                            </div>
                        </div>
                    </a>
                    
                    <!-- Concept 2: The Global & Dynamic -->
                    <a href="/concept/global" class="concept-card block bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl">
                        <div class="h-48 bg-gradient-to-br from-blue-600 to-green-600"></div>
                        <div class="p-6">
                            <h2 class="text-2xl font-bold text-gray-900 mb-2">The Global & Dynamic</h2>
                            <p class="text-gray-600 mb-4">Forward-thinking, innovative, and interconnected global leadership.</p>
                            <div class="flex flex-wrap gap-2">
                                <span class="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">Modern</span>
                                <span class="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">Interactive</span>
                                <span class="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">Data-Driven</span>
                            </div>
                        </div>
                    </a>
                    
                    <!-- Concept 3: The Artisan & Exclusive -->
                    <a href="/concept/artisan" class="concept-card block bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl">
                        <div class="h-48 bg-gradient-to-br from-gray-800 to-gray-600"></div>
                        <div class="p-6">
                            <h2 class="text-2xl font-bold text-gray-900 mb-2">The Artisan & Exclusive</h2>
                            <p class="text-gray-600 mb-4">Curated portfolio of bespoke, high-quality ventures with attention to detail.</p>
                            <div class="flex flex-wrap gap-2">
                                <span class="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">Luxury</span>
                                <span class="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">Craftsmanship</span>
                                <span class="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">Exclusive</span>
                            </div>
                        </div>
                    </a>
                </div>
                
                <div class="mt-16 text-center">
                    <p class="text-sm text-gray-500 mb-8">
                        Developed for investor-focused, enterprise-grade corporate communication
                    </p>
                    
                    <!-- Vertex Vision Credit -->
                    <div class="border-t border-gray-200 pt-8">
                        <p class="text-sm text-gray-600 mb-4">Crafted for GFG by:</p>
                        <div class="flex items-center justify-center gap-2">
                            <!-- Vertex Vision Logo -->
                            <svg class="h-8 w-8" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                                <!-- Stylized V logo -->
                                <defs>
                                    <linearGradient id="vertexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" style="stop-color:#3B82F6;stop-opacity:1" />
                                        <stop offset="100%" style="stop-color:#10B981;stop-opacity:1" />
                                    </linearGradient>
                                </defs>
                                <polygon points="50,20 20,60 35,60 50,40 65,60 80,60" fill="url(#vertexGradient)" />
                                <polygon points="35,60 50,80 65,60 50,40" fill="url(#vertexGradient)" opacity="0.7" />
                            </svg>
                            <span class="text-xl font-semibold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                Vertex Vision
                            </span>
                        </div>
                        <p class="text-xs text-gray-400 mt-2">Digital Excellence • Strategic Design • Innovation</p>
                    </div>
                </div>
            </div>
        </div>
    </body>
    </html>
`

// Landing page - redirect to the new URL
app.get('/', (c) => {
  return c.redirect('/vertexvisionconceptsforgfg')
})

// New URL for concept selection
app.get('/vertexvisionconceptsforgfg', (c) => {
  return c.html(conceptSelectionPage())
})

// Route to different concepts
app.get('/concept/established', establishedConcept)
app.get('/concept/global', globalConcept)
app.get('/concept/artisan', artisanConcept)

// API endpoints for dynamic data (placeholder for now)
app.get('/api/companies', (c) => {
  return c.json({
    companies: [
      { id: 1, name: 'Cherat Cement Company', category: 'Manufacturing' },
      { id: 2, name: 'Cherat Packaging Limited', category: 'Packaging' },
      { id: 3, name: 'Mirpurkhas Sugar Mills Limited', category: 'Agriculture' },
      { id: 4, name: 'Greaves Pakistan Private Limited', category: 'Engineering' }
    ]
  })
})

app.get('/api/financials', (c) => {
  return c.json({
    revenue: '1.2B',
    growth: '+12%',
    employees: '10,000+',
    countries: 15
  })
})

export default app