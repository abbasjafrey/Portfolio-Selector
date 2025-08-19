import { Context } from 'hono'

export const establishedConcept = (c: Context) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="description" content="Ghulam Faruque Group - Building Pakistan's Future Since 1964. A legacy of innovation, trust, and excellence across cement, packaging, sugar, and engineering industries.">
        <title>Ghulam Faruque Group - A Legacy of Excellence</title>
        
        <!-- Premium Fonts -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Icons -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <!-- Parallax Library -->
        <script src="https://cdn.jsdelivr.net/npm/simple-parallax-js@5.6.2/dist/simpleParallax.min.js"></script>
        
        <style>
            :root {
                --gfg-green: #004d26;
                --gfg-blue: #003d7a;
                --gfg-gray: #f8f8f8;
                --gfg-dark: #1a1a1a;
                --gfg-gold: #b8860b;
            }
            
            body {
                font-family: 'Outfit', sans-serif;
                background-color: var(--gfg-gray);
                color: var(--gfg-dark);
            }
            
            h1, h2, h3 {
                font-family: 'Instrument Serif', serif;
                font-weight: 400;
            }
            
            /* Parallax container styles */
            .parallax-wrapper {
                overflow: hidden;
            }
            
            .parallax-element {
                will-change: transform;
                transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            /* Hero parallax overlay */
            .hero-overlay {
                background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,77,38,0.8) 100%);
            }
            
            /* Timeline animations */
            .timeline-line {
                background: linear-gradient(180deg, var(--gfg-gold) 0%, var(--gfg-green) 100%);
            }
            
            /* Navigation hover effects */
            .nav-item {
                position: relative;
                transition: all 0.3s ease;
                font-weight: 500;
            }
            
            .nav-item::after {
                content: '';
                position: absolute;
                bottom: -2px;
                left: 0;
                width: 0;
                height: 2px;
                background-color: var(--gfg-gold);
                transition: width 0.3s ease;
            }
            
            .nav-item:hover::after {
                width: 100%;
            }
            
            /* Card hover with parallax effect */
            .company-card {
                transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                transform-style: preserve-3d;
            }
            
            .company-card:hover {
                transform: translateY(-10px) rotateX(5deg);
                box-shadow: 0 30px 60px rgba(0,0,0,0.2);
            }
            
            .company-card .card-image {
                transition: transform 0.6s ease;
            }
            
            .company-card:hover .card-image {
                transform: scale(1.1);
            }
            
            /* Smooth reveal animations */
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .fade-in-up {
                animation: fadeInUp 1s ease-out;
            }
            
            /* Heritage image filter */
            .heritage-image {
                filter: sepia(0.1) contrast(1.05);
                transition: filter 0.3s ease;
            }
            
            .heritage-image:hover {
                filter: sepia(0) contrast(1.1);
            }
            
            /* Stat cards */
            .stat-card {
                background: linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%);
                border-left: 4px solid var(--gfg-green);
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            
            .stat-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            }
            
            /* Parallax scroll effects */
            .parallax-container {
                position: relative;
                overflow: hidden;
            }
            
            .parallax-bg {
                position: absolute;
                top: -20%;
                left: 0;
                width: 100%;
                height: 120%;
                will-change: transform;
            }
            
            /* Smooth scrolling */
            html {
                scroll-behavior: smooth;
            }
            
            /* Premium button styles */
            .premium-button {
                position: relative;
                overflow: hidden;
                transition: all 0.3s ease;
            }
            
            .premium-button::before {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
                transition: left 0.5s ease;
            }
            
            .premium-button:hover::before {
                left: 100%;
            }
        </style>
    </head>
    <body>
        <!-- Navigation -->
        <nav class="fixed w-full bg-white shadow-lg z-50">
            <div class="max-w-7xl mx-auto px-6">
                <div class="flex justify-between items-center h-20">
                    <div class="flex items-center">
                        <img src="https://gfg.com.pk/wp-content/uploads/2019/09/gfglogo-300x58.png" alt="Ghulam Faruque Group" class="h-12">
                    </div>
                    <div class="hidden md:flex space-x-8">
                        <a href="#heritage" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Our Heritage</a>
                        <a href="#companies" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Our Companies</a>
                        <a href="#leadership" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Leadership</a>
                        <a href="#financials" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Financials</a>
                        <a href="#sustainability" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Sustainability</a>
                        <a href="#contact" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Contact</a>
                    </div>
                    <div class="flex items-center space-x-4">
                        <button class="text-gray-700 hover:text-gray-900">
                            <i class="fas fa-search"></i>
                        </button>
                        <button class="premium-button bg-gradient-to-r from-green-800 to-blue-900 text-white px-6 py-2 rounded hover:opacity-90 transition">
                            Investor Relations
                        </button>
                    </div>
                </div>
            </div>
        </nav>
        
        <!-- Hero Section with Parallax -->
        <section class="relative h-screen flex items-center justify-center overflow-hidden parallax-container">
            <div class="parallax-bg">
                <img src="https://gfg.com.pk/wp-content/uploads/2021/12/KHQ_3046.jpg" 
                     alt="Ghulam Faruque Group Operations" 
                     class="w-full h-full object-cover parallax-hero"
                     data-parallax-speed="0.5">
                <div class="hero-overlay absolute inset-0"></div>
            </div>
            
            <div class="relative z-10 text-center text-white max-w-5xl mx-auto px-6 fade-in-up">
                <h1 class="text-5xl md:text-7xl mb-6" style="font-weight: 400; letter-spacing: -0.02em;">
                    Building Pakistan's Future
                </h1>
                <div class="w-24 h-1 mx-auto mb-6" style="background-color: var(--gfg-gold);"></div>
                <p class="text-xl md:text-2xl mb-8 font-light">
                    A Legacy of Excellence Since 1964
                </p>
                <p class="text-lg mb-8 max-w-3xl mx-auto">
                    The Ghulam Faruque Group stands as a pillar of Pakistan's industrial landscape, 
                    driving growth through innovation, sustainability, and unwavering commitment to quality.
                </p>
                <div class="flex flex-col md:flex-row gap-4 justify-center">
                    <a href="#heritage" class="premium-button bg-white text-gray-900 px-8 py-4 rounded hover:bg-gray-100 transition font-semibold">
                        Explore Our Heritage
                    </a>
                    <a href="#financials" class="premium-button border-2 border-white text-white px-8 py-4 rounded hover:bg-white hover:text-gray-900 transition font-semibold">
                        View Annual Report 2024
                    </a>
                </div>
            </div>
            
            <!-- Scroll Indicator -->
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
                <i class="fas fa-chevron-down text-2xl"></i>
            </div>
        </section>
        
        <!-- Key Metrics Bar with Parallax -->
        <section class="bg-white py-8 shadow-md" data-parallax-offset="100">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div class="text-center stat-card p-4 rounded-lg">
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">60+</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Years of Excellence</p>
                    </div>
                    <div class="text-center stat-card p-4 rounded-lg">
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">PKR 91.2M</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Annual Revenue</p>
                    </div>
                    <div class="text-center stat-card p-4 rounded-lg">
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">10,000+</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Employees</p>
                    </div>
                    <div class="text-center stat-card p-4 rounded-lg">
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">6</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Major Companies</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Our Founder Section with Parallax -->
        <section id="heritage" class="py-20 parallax-wrapper">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl mb-4" style="color: var(--gfg-dark); font-weight: 400;">Our Founder's Vision</h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                        The foundation of an industrial empire built on excellence and integrity
                    </p>
                </div>
                
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <div class="parallax-element" data-parallax-speed="0.8">
                        <img src="https://gfg.com.pk/wp-content/uploads/2019/09/ceo.jpg" 
                             alt="Ghulam Faruque Khan - Founder" 
                             class="w-full rounded-lg shadow-xl heritage-image">
                    </div>
                    <div>
                        <h3 class="text-3xl mb-4" style="font-weight: 400;">Ghulam Faruque Khan</h3>
                        <p class="text-lg text-gray-600 mb-4">Khan Bahadur O.B.E., C.I.E., Order of Civil Merit (Spain), H.P.K.</p>
                        <p class="text-gray-600 mb-4">
                            <strong>1899 - 1992</strong>
                        </p>
                        <p class="text-gray-600 mb-6 leading-relaxed">
                            The late Ghulam Faruque was a prominent and respected name in the industrial and financial sectors 
                            of Pakistan who as the Chairman of the Pakistan Industrial Development Corporation has often been 
                            credited with spearheading Pakistan's industrial revolution.
                        </p>
                        <p class="text-gray-600 mb-6 leading-relaxed">
                            He founded the Group and oversaw its successful growth and development on the basis of the values 
                            he espoused. Ghulam Faruque was passionate about the development of Pakistan, most especially through 
                            the avenues of business and trade and was a firm believer in the need to develop robust institutions 
                            that would serve the nation and its people.
                        </p>
                        <blockquote class="border-l-4 border-green-700 pl-6 italic text-gray-700">
                            "Build institutions that serve the nation and its people with excellence and integrity."
                        </blockquote>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Portfolio Companies with Parallax Cards -->
        <section id="companies" class="py-20 bg-white">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl mb-4" style="color: var(--gfg-dark); font-weight: 400;">Our Companies</h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                        A diversified portfolio of industry leaders driving Pakistan's economic growth
                    </p>
                </div>
                
                <div class="grid md:grid-cols-2 gap-8">
                    <!-- Cherat Cement -->
                    <div class="company-card bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                        <div class="h-48 overflow-hidden">
                            <img src="https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-2.jpg" 
                                 alt="Cherat Cement" 
                                 class="card-image w-full h-full object-cover">
                        </div>
                        <div class="p-8">
                            <img src="https://gfg.com.pk/cccl/wp-content/uploads/2019/11/logo.png" alt="Cherat Cement Logo" class="h-12 mb-4">
                            <h3 class="text-2xl mb-3" style="font-weight: 400;">Cherat Cement Company Limited</h3>
                            <p class="text-gray-600 mb-4">
                                Pakistan's premier cement manufacturer with state-of-the-art production facilities. 
                                Recognized for quality and sustainable manufacturing practices.
                            </p>
                            <div class="flex justify-between items-center mb-4">
                                <div>
                                    <p class="text-sm text-gray-500">Established</p>
                                    <p class="font-bold">1981</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Capacity</p>
                                    <p class="font-bold">4.2M Tons/Year</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Plants</p>
                                    <p class="font-bold">3 Lines</p>
                                </div>
                            </div>
                            <a href="https://gfg.com.pk/cccl/" target="_blank" class="text-green-700 font-semibold hover:text-green-800 transition">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Cherat Packaging -->
                    <div class="company-card bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                        <div class="h-48 overflow-hidden">
                            <img src="https://gfg.com.pk/wp-content/uploads/2021/12/KHQ_3046.jpg" 
                                 alt="Cherat Packaging" 
                                 class="card-image w-full h-full object-cover">
                        </div>
                        <div class="p-8">
                            <img src="https://gfg.com.pk/cpl/wp-content/uploads/2019/09/CPL-Logo-Small.png" alt="Cherat Packaging Logo" class="h-12 mb-4">
                            <h3 class="text-2xl mb-3" style="font-weight: 400;">Cherat Packaging Limited</h3>
                            <p class="text-gray-600 mb-4">
                                Leading manufacturer of Polypropylene and Kraft Paper bags, serving domestic and international markets 
                                with sustainable packaging solutions.
                            </p>
                            <div class="flex justify-between items-center mb-4">
                                <div>
                                    <p class="text-sm text-gray-500">Established</p>
                                    <p class="font-bold">1991</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Production</p>
                                    <p class="font-bold">165M Bags/Year</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Divisions</p>
                                    <p class="font-bold">3</p>
                                </div>
                            </div>
                            <a href="https://gfg.com.pk/cpl/" target="_blank" class="text-blue-700 font-semibold hover:text-blue-800 transition">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Mirpurkhas Sugar Mills -->
                    <div class="company-card bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                        <div class="h-48 overflow-hidden">
                            <img src="https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-3.jpg" 
                                 alt="Mirpurkhas Sugar Mills" 
                                 class="card-image w-full h-full object-cover">
                        </div>
                        <div class="p-8">
                            <img src="https://gfg.com.pk/msm/wp-content/uploads/2019/09/MirpurkhasSugarMillsLimited-Small.png" alt="MSM Logo" class="h-12 mb-4">
                            <h3 class="text-2xl mb-3" style="font-weight: 400;">Mirpurkhas Sugar Mills Limited</h3>
                            <p class="text-gray-600 mb-4">
                                One of Pakistan's first industrial ventures, contributing to the agricultural economy 
                                and supporting thousands of farmers.
                            </p>
                            <div class="flex justify-between items-center mb-4">
                                <div>
                                    <p class="text-sm text-gray-500">Established</p>
                                    <p class="font-bold">1964</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Crushing Capacity</p>
                                    <p class="font-bold">12,500 TCD</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Farmers</p>
                                    <p class="font-bold">25,000+</p>
                                </div>
                            </div>
                            <a href="https://gfg.com.pk/msm/" target="_blank" class="text-amber-700 font-semibold hover:text-amber-800 transition">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Greaves Pakistan -->
                    <div class="company-card bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                        <div class="h-48 overflow-hidden">
                            <img src="https://gfg.com.pk/wp-content/uploads/2021/10/GPPL-MainBanner.png" 
                                 alt="Greaves Pakistan" 
                                 class="card-image w-full h-full object-cover">
                        </div>
                        <div class="p-8">
                            <div class="h-12 mb-4 flex items-center">
                                <span class="text-2xl font-bold text-gray-700">GREAVES</span>
                            </div>
                            <h3 class="text-2xl mb-3" style="font-weight: 400;">Greaves Pakistan (Pvt.) Limited</h3>
                            <p class="text-gray-600 mb-4">
                                Engineering excellence providing innovative solutions for industrial and infrastructure sectors 
                                across Pakistan.
                            </p>
                            <div class="flex justify-between items-center mb-4">
                                <div>
                                    <p class="text-sm text-gray-500">Established</p>
                                    <p class="font-bold">1859</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Projects</p>
                                    <p class="font-bold">500+</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Industries</p>
                                    <p class="font-bold">15+</p>
                                </div>
                            </div>
                            <a href="#" class="text-gray-700 font-semibold hover:text-gray-800 transition">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Greaves Airconditioning -->
                    <div class="company-card bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                        <div class="h-48 overflow-hidden">
                            <img src="https://gfg.com.pk/wp-content/uploads/2024/03/GAC-website-Title-Page.jpg" 
                                 alt="Greaves AC" 
                                 class="card-image w-full h-full object-cover">
                        </div>
                        <div class="p-8">
                            <div class="h-12 mb-4 flex items-center">
                                <img src="https://gfg.com.pk/gac/wp-content/uploads/2019/09/York-Logo.png" alt="York Logo" class="h-10">
                            </div>
                            <h3 class="text-2xl mb-3" style="font-weight: 400;">Greaves Airconditioning (Pvt.) Limited</h3>
                            <p class="text-gray-600 mb-4">
                                Exclusive distributors of York air conditioning systems, providing HVAC solutions 
                                for commercial and industrial sectors.
                            </p>
                            <div class="flex justify-between items-center mb-4">
                                <div>
                                    <p class="text-sm text-gray-500">Partner</p>
                                    <p class="font-bold">York</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Services</p>
                                    <p class="font-bold">HVAC Solutions</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Coverage</p>
                                    <p class="font-bold">Nationwide</p>
                                </div>
                            </div>
                            <a href="https://gfg.com.pk/gac/" target="_blank" class="text-blue-700 font-semibold hover:text-blue-800 transition">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- UniCol -->
                    <div class="company-card bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                        <div class="h-48 overflow-hidden">
                            <img src="https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-1.jpg" 
                                 alt="UniCol" 
                                 class="card-image w-full h-full object-cover">
                        </div>
                        <div class="p-8">
                            <div class="h-12 mb-4 flex items-center">
                                <span class="text-2xl font-bold text-purple-700">UNICOL</span>
                            </div>
                            <h3 class="text-2xl mb-3" style="font-weight: 400;">UniCol Limited</h3>
                            <p class="text-gray-600 mb-4">
                                Specialized chemical manufacturing providing innovative solutions for various industrial applications.
                            </p>
                            <div class="flex justify-between items-center mb-4">
                                <div>
                                    <p class="text-sm text-gray-500">Focus</p>
                                    <p class="font-bold">Chemicals</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Markets</p>
                                    <p class="font-bold">Domestic</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Products</p>
                                    <p class="font-bold">Industrial</p>
                                </div>
                            </div>
                            <a href="#" class="text-purple-700 font-semibold hover:text-purple-800 transition">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Leadership Section with Parallax -->
        <section id="leadership" class="py-20 parallax-wrapper">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl mb-4" style="color: var(--gfg-dark); font-weight: 400;">Leadership</h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                        Visionary leaders committed to excellence and sustainable growth
                    </p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8">
                    <div class="text-center parallax-element" data-parallax-speed="0.9">
                        <div class="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                            <img src="https://gfg.com.pk/cccl/wp-content/uploads/2020/10/Omar-Sb-150x150.jpg" 
                                 alt="Omar Faruque - Chairman" 
                                 class="w-full h-full object-cover scale-150">
                        </div>
                        <h3 class="text-xl mb-1" style="font-weight: 500;">Mr. Omar Faruque</h3>
                        <p class="text-gray-600 mb-2">Chairman</p>
                        <p class="text-sm text-gray-500">Non-Executive Director, leading the group's strategic vision</p>
                    </div>
                    
                    <div class="text-center parallax-element" data-parallax-speed="1">
                        <div class="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                            <img src="https://gfg.com.pk/cccl/wp-content/uploads/2020/10/Azam-Sb-150x150.jpg" 
                                 alt="Azam Faruque - CEO" 
                                 class="w-full h-full object-cover scale-150">
                        </div>
                        <h3 class="text-xl mb-1" style="font-weight: 500;">Mr. Azam Faruque</h3>
                        <p class="text-gray-600 mb-2">Chief Executive Officer</p>
                        <p class="text-sm text-gray-500">Executive Director, driving operational excellence</p>
                    </div>
                    
                    <div class="text-center parallax-element" data-parallax-speed="0.9">
                        <div class="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg bg-gray-200">
                            <div class="w-full h-full flex items-center justify-center">
                                <i class="fas fa-user text-6xl text-gray-400"></i>
                            </div>
                        </div>
                        <h3 class="text-xl mb-1" style="font-weight: 500;">Mr. Yasir Masood</h3>
                        <p class="text-gray-600 mb-2">Chief Financial Officer</p>
                        <p class="text-sm text-gray-500">Ensuring financial strength and sustainable growth</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Footer -->
        <footer class="bg-gray-900 text-white py-12">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <img src="https://gfg.com.pk/wp-content/uploads/2019/09/gfglogo-300x58.png" alt="GFG Logo" class="h-8 mb-4 brightness-0 invert">
                        <p class="text-gray-400 text-sm">
                            Building Pakistan's future through industrial excellence and sustainable growth since 1964.
                        </p>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Our Companies</h4>
                        <ul class="space-y-2 text-sm text-gray-400">
                            <li><a href="https://gfg.com.pk/cccl/" target="_blank" class="hover:text-white transition">Cherat Cement</a></li>
                            <li><a href="https://gfg.com.pk/cpl/" target="_blank" class="hover:text-white transition">Cherat Packaging</a></li>
                            <li><a href="https://gfg.com.pk/msm/" target="_blank" class="hover:text-white transition">Mirpurkhas Sugar Mills</a></li>
                            <li><a href="#" class="hover:text-white transition">Greaves Pakistan</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Resources</h4>
                        <ul class="space-y-2 text-sm text-gray-400">
                            <li><a href="#" class="hover:text-white transition">Annual Reports</a></li>
                            <li><a href="#" class="hover:text-white transition">Financial Statements</a></li>
                            <li><a href="#" class="hover:text-white transition">Corporate Governance</a></li>
                            <li><a href="#" class="hover:text-white transition">Policies</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Contact</h4>
                        <p class="text-sm text-gray-400 mb-4">
                            Modern Motors House<br>
                            Beaumont Road, Karachi<br>
                            +92 21 3568 3566
                        </p>
                        <div class="flex space-x-4">
                            <a href="https://www.linkedin.com/company/ghulamfaruquegroup" target="_blank" class="text-gray-400 hover:text-white transition">
                                <i class="fab fa-linkedin text-xl"></i>
                            </a>
                        </div>
                    </div>
                </div>
                
                <div class="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; 2024 Ghulam Faruque Group. All rights reserved.</p>
                </div>
            </div>
        </footer>
        
        <script>
            // Initialize parallax on images
            document.addEventListener('DOMContentLoaded', function() {
                // Hero parallax
                const heroImage = document.querySelector('.parallax-hero');
                if (heroImage) {
                    new simpleParallax(heroImage, {
                        scale: 1.5,
                        delay: 0.6,
                        transition: 'cubic-bezier(0,0,0,1)'
                    });
                }
                
                // Company card images parallax
                const cardImages = document.querySelectorAll('.card-image');
                new simpleParallax(cardImages, {
                    scale: 1.3,
                    delay: 0.4,
                    transition: 'cubic-bezier(0,0,0,1)'
                });
                
                // Leadership images parallax
                const leaderImages = document.querySelectorAll('.parallax-element');
                leaderImages.forEach((img, index) => {
                    new simpleParallax(img, {
                        scale: 1.2,
                        delay: 0.3 + (index * 0.1),
                        orientation: 'up'
                    });
                });
            });
            
            // Smooth scrolling for anchor links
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
            
            // Advanced parallax scroll effect
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                
                // Hero overlay parallax
                const heroOverlay = document.querySelector('.hero-overlay');
                if (heroOverlay) {
                    heroOverlay.style.transform = \`translateY(\${scrolled * 0.3}px)\`;
                }
                
                // Stats cards parallax
                const statCards = document.querySelectorAll('.stat-card');
                statCards.forEach((card, index) => {
                    const speed = 0.5 + (index * 0.1);
                    card.style.transform = \`translateY(\${scrolled * -speed * 0.1}px)\`;
                });
            });
            
            // Fade in animation on scroll
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in-up');
                    }
                });
            }, observerOptions);
            
            document.querySelectorAll('section').forEach(section => {
                observer.observe(section);
            });
        </script>
    </body>
    </html>
  `)
}