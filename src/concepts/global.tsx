import { Context } from 'hono'

export const globalConcept = (c: Context) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="description" content="Ghulam Faruque Group - Innovating for Tomorrow. A global conglomerate driving sustainable growth through technology and innovation across Pakistan and beyond.">
        <title>Ghulam Faruque Group - Global Innovation Leader</title>
        
        <!-- Fonts -->
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Icons -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <!-- Chart.js for data visualization -->
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        
        <style>
            :root {
                --gfg-green: #00c896;
                --gfg-blue: #003d7a;
                --gfg-dark: #0a0e27;
                --gfg-accent: #ff6b35;
                --gfg-gray: #1a1f3a;
            }
            
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Inter', sans-serif;
                background-color: var(--gfg-dark);
                color: #ffffff;
                overflow-x: hidden;
            }
            
            h1, h2, h3 {
                font-family: 'Space Grotesk', sans-serif;
                font-weight: 700;
            }
            
            /* Dark mode scrollbar */
            ::-webkit-scrollbar {
                width: 10px;
            }
            
            ::-webkit-scrollbar-track {
                background: var(--gfg-dark);
            }
            
            ::-webkit-scrollbar-thumb {
                background: var(--gfg-blue);
                border-radius: 5px;
            }
            
            /* Gradient text */
            .gradient-text {
                background: linear-gradient(135deg, var(--gfg-green) 0%, var(--gfg-blue) 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            
            /* Glassmorphism effect */
            .glass {
                background: rgba(255, 255, 255, 0.05);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            /* Animated gradient background */
            .animated-gradient {
                background: linear-gradient(135deg, var(--gfg-green), var(--gfg-blue), var(--gfg-accent));
                background-size: 300% 300%;
                animation: gradient-animation 15s ease infinite;
            }
            
            @keyframes gradient-animation {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
            
            /* Card hover effects */
            .hover-card {
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                cursor: pointer;
            }
            
            .hover-card:hover {
                transform: translateY(-10px) scale(1.02);
                box-shadow: 0 20px 40px rgba(0, 198, 150, 0.3);
            }
            
            /* Network animation */
            .network-line {
                stroke-dasharray: 1000;
                stroke-dashoffset: 1000;
                animation: draw 3s linear forwards;
            }
            
            @keyframes draw {
                to {
                    stroke-dashoffset: 0;
                }
            }
            
            /* Floating animation */
            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-20px); }
            }
            
            .float {
                animation: float 3s ease-in-out infinite;
            }
            
            /* Glow effect */
            .glow {
                box-shadow: 0 0 20px rgba(0, 198, 150, 0.5);
            }
            
            /* Custom navigation */
            .nav-link {
                position: relative;
                overflow: hidden;
            }
            
            .nav-link::before {
                content: '';
                position: absolute;
                bottom: 0;
                left: -100%;
                width: 100%;
                height: 2px;
                background: var(--gfg-green);
                transition: left 0.3s ease;
            }
            
            .nav-link:hover::before {
                left: 0;
            }
            
            /* Data card animations */
            .data-card {
                opacity: 0;
                transform: translateY(30px);
                animation: slideInUp 0.6s forwards;
            }
            
            @keyframes slideInUp {
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .data-card:nth-child(1) { animation-delay: 0.1s; }
            .data-card:nth-child(2) { animation-delay: 0.2s; }
            .data-card:nth-child(3) { animation-delay: 0.3s; }
            .data-card:nth-child(4) { animation-delay: 0.4s; }
            
            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
            
            .pulse {
                animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            }
        </style>
    </head>
    <body>
        <!-- Futuristic Navigation -->
        <nav class="fixed w-full glass z-50 px-8 py-4">
            <div class="max-w-7xl mx-auto flex justify-between items-center">
                <div class="flex items-center space-x-3">
                    <img src="https://gfg.com.pk/wp-content/uploads/2019/09/gfglogo.png" alt="GFG Logo" class="h-8 brightness-0 invert">
                </div>
                
                <div class="hidden md:flex space-x-8">
                    <a href="#overview" class="nav-link text-gray-300 hover:text-white transition">Overview</a>
                    <a href="#global" class="nav-link text-gray-300 hover:text-white transition">Global Reach</a>
                    <a href="#innovation" class="nav-link text-gray-300 hover:text-white transition">Innovation</a>
                    <a href="#data" class="nav-link text-gray-300 hover:text-white transition">Data Center</a>
                    <a href="#ventures" class="nav-link text-gray-300 hover:text-white transition">Ventures</a>
                    <a href="#future" class="nav-link text-gray-300 hover:text-white transition">Future</a>
                </div>
                
                <div class="flex items-center space-x-4">
                    <button class="p-2 glass rounded-lg hover:bg-white hover:bg-opacity-10 transition">
                        <i class="fas fa-search"></i>
                    </button>
                    <button class="px-6 py-2 animated-gradient rounded-lg font-semibold hover:shadow-lg transition">
                        Connect
                    </button>
                </div>
            </div>
        </nav>
        
        <!-- Hero Section with Video Background -->
        <section class="relative h-screen flex items-center justify-center overflow-hidden">
            <!-- Animated particle background -->
            <div class="absolute inset-0">
                <div class="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-green-900/20"></div>
                <canvas id="particles" class="absolute inset-0"></canvas>
                <!-- Background image from GFG -->
                <img src="https://gfg.com.pk/wp-content/uploads/2021/10/GPPL-MainBanner.png" 
                     alt="GFG Operations" 
                     class="absolute inset-0 w-full h-full object-cover opacity-20">
            </div>
            
            <!-- Hero Content -->
            <div class="relative z-10 text-center max-w-6xl mx-auto px-6">
                <div class="mb-6">
                    <span class="text-sm tracking-[0.3em] uppercase text-green-400">Ghulam Faruque Group</span>
                </div>
                <h1 class="text-6xl md:text-8xl font-black mb-6">
                    <span class="gradient-text">Innovating</span>
                    <br>
                    <span class="text-white">Tomorrow</span>
                </h1>
                
                <p class="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                    60 years of transforming industries through technology, sustainability, and human potential across Pakistan and beyond
                </p>
                
                <div class="flex flex-col md:flex-row gap-4 justify-center mb-12">
                    <button class="px-8 py-4 glass rounded-lg font-semibold hover:bg-white hover:bg-opacity-10 transition">
                        <i class="fas fa-play mr-2"></i> Watch Vision 2030
                    </button>
                    <button class="px-8 py-4 border border-green-500 text-green-500 rounded-lg font-semibold hover:bg-green-500 hover:text-white transition">
                        Explore Innovations
                    </button>
                </div>
                
                <!-- Live metrics ticker -->
                <div class="glass rounded-lg p-4 inline-flex space-x-8">
                    <div class="text-center">
                        <p class="text-2xl font-bold gradient-text">PKR 91.2M</p>
                        <p class="text-xs text-gray-400">Market Cap</p>
                    </div>
                    <div class="text-center">
                        <p class="text-2xl font-bold gradient-text">6</p>
                        <p class="text-xs text-gray-400">Companies</p>
                    </div>
                    <div class="text-center">
                        <p class="text-2xl font-bold gradient-text">10K+</p>
                        <p class="text-xs text-gray-400">Employees</p>
                    </div>
                    <div class="text-center">
                        <p class="text-2xl font-bold text-green-500">A+</p>
                        <p class="text-xs text-gray-400">Credit Rating</p>
                    </div>
                </div>
            </div>
            
            <!-- Scroll indicator -->
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <div class="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                    <div class="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
                </div>
            </div>
        </section>
        
        <!-- Global Network Section -->
        <section id="global" class="py-20 relative">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4">
                        <span class="gradient-text">Our Network</span>
                    </h2>
                    <p class="text-xl text-gray-400">From Pakistan to the world - building connections that matter</p>
                </div>
                
                <!-- Interactive Globe -->
                <div class="relative mb-16 h-96">
                    <!-- SVG Network Lines -->
                    <svg class="absolute inset-0 w-full h-full" viewBox="0 0 1200 400">
                        <path class="network-line" d="M200,200 Q600,100 1000,200" stroke="#00c896" stroke-width="2" fill="none" opacity="0.5"/>
                        <path class="network-line" d="M300,300 Q600,200 900,300" stroke="#003d7a" stroke-width="2" fill="none" opacity="0.5" style="animation-delay: 0.5s"/>
                        <path class="network-line" d="M400,150 Q600,250 800,150" stroke="#ff6b35" stroke-width="2" fill="none" opacity="0.5" style="animation-delay: 1s"/>
                        
                        <!-- Connection points -->
                        <circle cx="600" cy="200" r="8" fill="#003d7a" class="pulse"/>
                        <circle cx="200" cy="200" r="5" fill="#00c896" class="pulse"/>
                        <circle cx="1000" cy="200" r="5" fill="#00c896" class="pulse"/>
                    </svg>
                    
                    <!-- Location Cards -->
                    <div class="absolute top-10 left-10 glass p-4 rounded-lg float">
                        <h4 class="font-bold text-green-400">Pakistan HQ</h4>
                        <p class="text-sm text-gray-400">Karachi</p>
                        <p class="text-xs text-gray-500">Modern Motors House</p>
                    </div>
                    
                    <div class="absolute top-20 right-10 glass p-4 rounded-lg float" style="animation-delay: 0.5s">
                        <h4 class="font-bold text-blue-400">Manufacturing</h4>
                        <p class="text-sm text-gray-400">Nowshera, KPK</p>
                        <p class="text-xs text-gray-500">Cement Plants</p>
                    </div>
                    
                    <div class="absolute bottom-10 left-1/3 glass p-4 rounded-lg float" style="animation-delay: 1s">
                        <h4 class="font-bold text-orange-400">Agriculture</h4>
                        <p class="text-sm text-gray-400">Mirpurkhas, Sindh</p>
                        <p class="text-xs text-gray-500">Sugar Mills</p>
                    </div>
                </div>
                
                <!-- Stats Grid -->
                <div class="grid md:grid-cols-4 gap-6">
                    <div class="glass p-6 rounded-lg hover-card data-card">
                        <div class="w-12 h-12 animated-gradient rounded-lg mb-4"></div>
                        <h3 class="text-3xl font-bold gradient-text mb-2">3</h3>
                        <p class="text-gray-400">Production Sites</p>
                        <p class="text-xs text-gray-500 mt-2">Strategic locations</p>
                    </div>
                    
                    <div class="glass p-6 rounded-lg hover-card data-card">
                        <div class="w-12 h-12 animated-gradient rounded-lg mb-4"></div>
                        <h3 class="text-3xl font-bold gradient-text mb-2">25K+</h3>
                        <p class="text-gray-400">Farmers Supported</p>
                        <p class="text-xs text-gray-500 mt-2">Agricultural partners</p>
                    </div>
                    
                    <div class="glass p-6 rounded-lg hover-card data-card">
                        <div class="w-12 h-12 animated-gradient rounded-lg mb-4"></div>
                        <h3 class="text-3xl font-bold gradient-text mb-2">24/7</h3>
                        <p class="text-gray-400">Operations</p>
                        <p class="text-xs text-gray-500 mt-2">Round-the-clock production</p>
                    </div>
                    
                    <div class="glass p-6 rounded-lg hover-card data-card">
                        <div class="w-12 h-12 animated-gradient rounded-lg mb-4"></div>
                        <h3 class="text-3xl font-bold gradient-text mb-2">60+</h3>
                        <p class="text-gray-400">Years</p>
                        <p class="text-xs text-gray-500 mt-2">Of excellence</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Innovation Hub -->
        <section id="innovation" class="py-20">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 class="text-5xl font-bold mb-6">
                            <span class="gradient-text">Innovation</span>
                            <br>
                            <span class="text-white">at Scale</span>
                        </h2>
                        <p class="text-gray-400 mb-8">
                            Leveraging cutting-edge technology to revolutionize traditional industries. 
                            From state-of-the-art cement plants to modern packaging solutions.
                        </p>
                        
                        <div class="space-y-4 mb-8">
                            <div class="flex items-center space-x-4">
                                <div class="w-12 h-12 rounded-lg bg-green-500 bg-opacity-20 flex items-center justify-center">
                                    <i class="fas fa-industry text-green-500"></i>
                                </div>
                                <div>
                                    <h4 class="font-semibold">Smart Manufacturing</h4>
                                    <p class="text-sm text-gray-500">Line III with 13,000 TPD capacity</p>
                                </div>
                            </div>
                            
                            <div class="flex items-center space-x-4">
                                <div class="w-12 h-12 rounded-lg bg-blue-500 bg-opacity-20 flex items-center justify-center">
                                    <i class="fas fa-solar-panel text-blue-500"></i>
                                </div>
                                <div>
                                    <h4 class="font-semibold">Sustainable Energy</h4>
                                    <p class="text-sm text-gray-500">Solar power integration</p>
                                </div>
                            </div>
                            
                            <div class="flex items-center space-x-4">
                                <div class="w-12 h-12 rounded-lg bg-orange-500 bg-opacity-20 flex items-center justify-center">
                                    <i class="fas fa-recycle text-orange-500"></i>
                                </div>
                                <div>
                                    <h4 class="font-semibold">Eco-Friendly Packaging</h4>
                                    <p class="text-sm text-gray-500">Sustainable materials</p>
                                </div>
                            </div>
                        </div>
                        
                        <button class="px-8 py-3 animated-gradient rounded-lg font-semibold">
                            Explore Our Technology <i class="fas fa-arrow-right ml-2"></i>
                        </button>
                    </div>
                    
                    <div class="relative">
                        <!-- Tech Image from GFG -->
                        <div class="glass rounded-2xl p-2 glow overflow-hidden">
                            <img src="https://gfg.com.pk/cccl/wp-content/uploads/2020/01/P5180535-min-1024x768.jpg" 
                                 alt="Cherat Cement Plant" 
                                 class="w-full rounded-lg">
                        </div>
                        
                        <!-- Floating tech badges -->
                        <div class="absolute -top-4 -right-4 glass px-4 py-2 rounded-lg">
                            <span class="text-xs font-semibold gradient-text">ISO Certified</span>
                        </div>
                        <div class="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-lg">
                            <span class="text-xs font-semibold gradient-text">Industry 4.0</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Real-time Data Dashboard -->
        <section id="data" class="py-20">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4">
                        <span class="gradient-text">Live Performance</span>
                    </h2>
                    <p class="text-xl text-gray-400">Real-time insights across all operations</p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-6">
                    <!-- Production Metrics -->
                    <div class="glass rounded-lg p-6">
                        <div class="flex justify-between items-center mb-4">
                            <h3 class="font-semibold">Cement Production</h3>
                            <span class="text-xs text-green-500">↑ Active</span>
                        </div>
                        <div class="space-y-2">
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-400">Daily Output</span>
                                <span class="text-green-400">13,000 TPD</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-400">Annual Capacity</span>
                                <span class="text-green-400">4.2M Tons</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-400">Efficiency</span>
                                <span class="text-green-400">98.5%</span>
                            </div>
                        </div>
                        <canvas id="productionChart" height="150" class="mt-4"></canvas>
                    </div>
                    
                    <!-- Packaging Output -->
                    <div class="glass rounded-lg p-6">
                        <div class="flex justify-between items-center mb-4">
                            <h3 class="font-semibold">Packaging Lines</h3>
                            <span class="text-xs text-blue-500">Running</span>
                        </div>
                        <div class="space-y-2">
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-400">PP Bags</span>
                                <span class="text-blue-400">165M/Year</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-400">Kraft Paper</span>
                                <span class="text-blue-400">50M/Year</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-400">Export Markets</span>
                                <span class="text-blue-400">8 Countries</span>
                            </div>
                        </div>
                        <canvas id="packagingChart" height="150" class="mt-4"></canvas>
                    </div>
                    
                    <!-- Sugar Production -->
                    <div class="glass rounded-lg p-6">
                        <div class="flex justify-between items-center mb-4">
                            <h3 class="font-semibold">Sugar Mills</h3>
                            <span class="text-xs text-orange-500">Seasonal</span>
                        </div>
                        <div class="space-y-2">
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-400">Crushing Capacity</span>
                                <span class="text-orange-400">12,500 TCD</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-400">Farmers</span>
                                <span class="text-orange-400">25,000+</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-400">Since</span>
                                <span class="text-orange-400">1964</span>
                            </div>
                        </div>
                        <canvas id="sugarChart" height="150" class="mt-4"></canvas>
                    </div>
                </div>
                
                <!-- Key Performance Indicators -->
                <div class="mt-12 glass rounded-lg p-8">
                    <div class="grid md:grid-cols-5 gap-6 text-center">
                        <div>
                            <p class="text-3xl font-bold gradient-text">98.5%</p>
                            <p class="text-sm text-gray-400">Uptime</p>
                        </div>
                        <div>
                            <p class="text-3xl font-bold gradient-text">4.2M</p>
                            <p class="text-sm text-gray-400">Tons/Year</p>
                        </div>
                        <div>
                            <p class="text-3xl font-bold gradient-text">A+</p>
                            <p class="text-sm text-gray-400">PACRA Rating</p>
                        </div>
                        <div>
                            <p class="text-3xl font-bold gradient-text">3</p>
                            <p class="text-sm text-gray-400">PSX Listed</p>
                        </div>
                        <div>
                            <p class="text-3xl font-bold gradient-text">ISO</p>
                            <p class="text-sm text-gray-400">Certified</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Dynamic Ventures Grid -->
        <section id="ventures" class="py-20">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4">
                        <span class="gradient-text">Our Ventures</span>
                    </h2>
                    <p class="text-xl text-gray-400">Six companies, one vision of excellence</p>
                </div>
                
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <!-- Cherat Cement -->
                    <div class="glass rounded-lg overflow-hidden hover-card group">
                        <div class="h-32" style="background: url('https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-2.jpg') center/cover;"></div>
                        <div class="p-6">
                            <img src="https://gfg.com.pk/cccl/wp-content/uploads/2019/11/logo.png" alt="Cherat Cement" class="h-8 mb-3 brightness-0 invert">
                            <h3 class="text-xl font-bold mb-2">Cherat Cement</h3>
                            <p class="text-sm text-gray-400 mb-4">Smart manufacturing with 3 production lines</p>
                            <div class="flex justify-between items-center">
                                <span class="text-xs glass px-3 py-1 rounded-full">Manufacturing</span>
                                <i class="fas fa-arrow-right text-green-500 group-hover:translate-x-2 transition"></i>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Cherat Packaging -->
                    <div class="glass rounded-lg overflow-hidden hover-card group">
                        <div class="h-32" style="background: url('https://gfg.com.pk/wp-content/uploads/2021/12/KHQ_3046.jpg') center/cover;"></div>
                        <div class="p-6">
                            <img src="https://gfg.com.pk/cpl/wp-content/uploads/2019/09/CPL-Logo-Small.png" alt="Cherat Packaging" class="h-8 mb-3 brightness-0 invert">
                            <h3 class="text-xl font-bold mb-2">Cherat Packaging</h3>
                            <p class="text-sm text-gray-400 mb-4">Sustainable packaging solutions worldwide</p>
                            <div class="flex justify-between items-center">
                                <span class="text-xs glass px-3 py-1 rounded-full">Packaging</span>
                                <i class="fas fa-arrow-right text-blue-500 group-hover:translate-x-2 transition"></i>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Mirpurkhas Sugar -->
                    <div class="glass rounded-lg overflow-hidden hover-card group">
                        <div class="h-32" style="background: url('https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-3.jpg') center/cover;"></div>
                        <div class="p-6">
                            <img src="https://gfg.com.pk/msm/wp-content/uploads/2019/09/MirpurkhasSugarMillsLimited-Small.png" alt="MSM" class="h-8 mb-3 brightness-0 invert">
                            <h3 class="text-xl font-bold mb-2">Mirpurkhas Sugar</h3>
                            <p class="text-sm text-gray-400 mb-4">Agricultural excellence since 1964</p>
                            <div class="flex justify-between items-center">
                                <span class="text-xs glass px-3 py-1 rounded-full">Agriculture</span>
                                <i class="fas fa-arrow-right text-amber-500 group-hover:translate-x-2 transition"></i>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Greaves Pakistan -->
                    <div class="glass rounded-lg overflow-hidden hover-card group">
                        <div class="h-32" style="background: url('https://gfg.com.pk/wp-content/uploads/2021/10/GPPL-MainBanner.png') center/cover;"></div>
                        <div class="p-6">
                            <h3 class="text-xl font-bold mb-2">Greaves Pakistan</h3>
                            <p class="text-sm text-gray-400 mb-4">Engineering solutions for infrastructure</p>
                            <div class="flex justify-between items-center">
                                <span class="text-xs glass px-3 py-1 rounded-full">Engineering</span>
                                <i class="fas fa-arrow-right text-purple-500 group-hover:translate-x-2 transition"></i>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Greaves Airconditioning -->
                    <div class="glass rounded-lg overflow-hidden hover-card group">
                        <div class="h-32" style="background: url('https://gfg.com.pk/wp-content/uploads/2024/03/GAC-website-Title-Page.jpg') center/cover;"></div>
                        <div class="p-6">
                            <h3 class="text-xl font-bold mb-2">Greaves AC</h3>
                            <p class="text-sm text-gray-400 mb-4">York HVAC solutions nationwide</p>
                            <div class="flex justify-between items-center">
                                <span class="text-xs glass px-3 py-1 rounded-full">HVAC</span>
                                <i class="fas fa-arrow-right text-cyan-500 group-hover:translate-x-2 transition"></i>
                            </div>
                        </div>
                    </div>
                    
                    <!-- UniCol -->
                    <div class="glass rounded-lg overflow-hidden hover-card group">
                        <div class="h-32" style="background: url('https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-1.jpg') center/cover;"></div>
                        <div class="p-6">
                            <h3 class="text-xl font-bold mb-2">UniCol Limited</h3>
                            <p class="text-sm text-gray-400 mb-4">Chemical solutions for industries</p>
                            <div class="flex justify-between items-center">
                                <span class="text-xs glass px-3 py-1 rounded-full">Chemicals</span>
                                <i class="fas fa-arrow-right text-pink-500 group-hover:translate-x-2 transition"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Future Vision -->
        <section id="future" class="py-20">
            <div class="max-w-7xl mx-auto px-6">
                <div class="glass rounded-2xl p-12 text-center">
                    <h2 class="text-5xl font-bold mb-6">
                        <span class="gradient-text">Vision 2030</span>
                    </h2>
                    <p class="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
                        Building on 60 years of excellence, we're transforming industries through innovation, 
                        sustainability, and unwavering commitment to Pakistan's growth.
                    </p>
                    
                    <div class="grid md:grid-cols-3 gap-8 mb-12">
                        <div>
                            <div class="text-4xl mb-4">🌍</div>
                            <h3 class="text-xl font-semibold mb-2">Sustainable Future</h3>
                            <p class="text-sm text-gray-400">Green energy and eco-friendly production</p>
                        </div>
                        <div>
                            <div class="text-4xl mb-4">🚀</div>
                            <h3 class="text-xl font-semibold mb-2">Tech Leadership</h3>
                            <p class="text-sm text-gray-400">Industry 4.0 implementation</p>
                        </div>
                        <div>
                            <div class="text-4xl mb-4">🤝</div>
                            <h3 class="text-xl font-semibold mb-2">Community Impact</h3>
                            <p class="text-sm text-gray-400">Supporting 50,000+ livelihoods</p>
                        </div>
                    </div>
                    
                    <div class="flex flex-col md:flex-row gap-4 justify-center">
                        <button class="px-8 py-4 animated-gradient rounded-lg font-semibold hover:shadow-lg transition">
                            Download Annual Report 2024
                        </button>
                        <button class="px-8 py-4 glass rounded-lg font-semibold hover:bg-white hover:bg-opacity-10 transition">
                            Partner With Us
                        </button>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Footer -->
        <footer class="py-12 border-t border-gray-800">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <img src="https://gfg.com.pk/wp-content/uploads/2019/09/gfglogo.png" alt="GFG Logo" class="h-8 mb-4 brightness-0 invert">
                        <p class="text-sm text-gray-400">
                            Building Pakistan's future since 1964.
                        </p>
                        <div class="flex space-x-4 mt-4">
                            <a href="https://www.linkedin.com/company/ghulamfaruquegroup" target="_blank" class="text-gray-400 hover:text-white transition">
                                <i class="fab fa-linkedin"></i>
                            </a>
                            <a href="#" class="text-gray-400 hover:text-white transition">
                                <i class="fab fa-twitter"></i>
                            </a>
                            <a href="#" class="text-gray-400 hover:text-white transition">
                                <i class="fab fa-youtube"></i>
                            </a>
                        </div>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Quick Links</h4>
                        <ul class="space-y-2 text-sm text-gray-400">
                            <li><a href="https://gfg.com.pk" target="_blank" class="hover:text-white transition">About</a></li>
                            <li><a href="#" class="hover:text-white transition">Careers</a></li>
                            <li><a href="#" class="hover:text-white transition">Investors</a></li>
                            <li><a href="#" class="hover:text-white transition">Sustainability</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Our Companies</h4>
                        <ul class="space-y-2 text-sm text-gray-400">
                            <li><a href="https://gfg.com.pk/cccl/" target="_blank" class="hover:text-white transition">Cherat Cement</a></li>
                            <li><a href="https://gfg.com.pk/cpl/" target="_blank" class="hover:text-white transition">Cherat Packaging</a></li>
                            <li><a href="https://gfg.com.pk/msm/" target="_blank" class="hover:text-white transition">Mirpurkhas Sugar</a></li>
                            <li><a href="https://gfg.com.pk/gac/" target="_blank" class="hover:text-white transition">Greaves AC</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Contact</h4>
                        <p class="text-sm text-gray-400 mb-4">
                            Modern Motors House<br>
                            Beaumont Road, Karachi<br>
                            +92 21 3568 3566
                        </p>
                    </div>
                </div>
                
                <div class="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; 2024 Ghulam Faruque Group. All rights reserved. | Privacy | Terms | Compliance</p>
                </div>
            </div>
        </footer>
        
        <script>
            // Particle animation
            const canvas = document.getElementById('particles');
            if (canvas) {
                const ctx = canvas.getContext('2d');
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                
                const particles = [];
                for (let i = 0; i < 50; i++) {
                    particles.push({
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        size: Math.random() * 2,
                        speedX: (Math.random() - 0.5) * 0.5,
                        speedY: (Math.random() - 0.5) * 0.5
                    });
                }
                
                function animate() {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    
                    particles.forEach(particle => {
                        particle.x += particle.speedX;
                        particle.y += particle.speedY;
                        
                        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
                        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
                        
                        ctx.beginPath();
                        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                        ctx.fillStyle = 'rgba(0, 198, 150, 0.5)';
                        ctx.fill();
                    });
                    
                    requestAnimationFrame(animate);
                }
                animate();
            }
            
            // Initialize charts with GFG data
            const chartConfig = {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.5)'
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.5)'
                        }
                    }
                }
            };
            
            // Production Chart
            const prodCtx = document.getElementById('productionChart');
            if (prodCtx) {
                new Chart(prodCtx, {
                    type: 'line',
                    data: {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                        datasets: [{
                            data: [350, 365, 370, 380, 390, 395],
                            borderColor: '#00c896',
                            backgroundColor: 'rgba(0, 198, 150, 0.1)',
                            tension: 0.4
                        }]
                    },
                    options: chartConfig
                });
            }
            
            // Packaging Chart
            const packCtx = document.getElementById('packagingChart');
            if (packCtx) {
                new Chart(packCtx, {
                    type: 'bar',
                    data: {
                        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                        datasets: [{
                            data: [40, 42, 41, 42],
                            backgroundColor: 'rgba(0, 61, 122, 0.8)'
                        }]
                    },
                    options: chartConfig
                });
            }
            
            // Sugar Chart
            const sugarCtx = document.getElementById('sugarChart');
            if (sugarCtx) {
                new Chart(sugarCtx, {
                    type: 'doughnut',
                    data: {
                        labels: ['Production', 'Capacity'],
                        datasets: [{
                            data: [75, 25],
                            backgroundColor: ['#ff6b35', 'rgba(255, 255, 255, 0.1)'],
                            borderWidth: 0
                        }]
                    },
                    options: {
                        ...chartConfig,
                        cutout: '70%'
                    }
                });
            }
            
            // Smooth scroll
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        </script>
    </body>
    </html>
  `)
}