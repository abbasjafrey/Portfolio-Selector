import { Context } from 'hono'

export const globalConcept = (c: Context) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="description" content="Ghulam Faruque Group - Fit for Purpose Industrial Solutions. Building sustainable infrastructure across Pakistan since 1964.">
        <title>Ghulam Faruque Group - Sustainable Industrial Future</title>
        
        <!-- Premium Fonts like Viriya Energy -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Icons -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <!-- GSAP for smooth animations -->
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
        
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            :root {
                --gfg-primary: #1a4d2e;
                --gfg-secondary: #003d7a;
                --gfg-accent: #00d4aa;
                --gfg-light: #f7f9fb;
                --gfg-dark: #0a0a0a;
                --gfg-gray: #6b7280;
            }
            
            body {
                font-family: 'Inter', sans-serif;
                background-color: #ffffff;
                color: var(--gfg-dark);
                overflow-x: hidden;
                line-height: 1.6;
            }
            
            h1, h2, h3, h4 {
                font-family: 'Syne', sans-serif;
                font-weight: 700;
                line-height: 1.1;
            }
            
            /* Custom cursor like Viriya */
            .cursor {
                width: 40px;
                height: 40px;
                border: 2px solid var(--gfg-accent);
                border-radius: 50%;
                position: fixed;
                pointer-events: none;
                transition: all 0.2s ease;
                z-index: 9999;
                mix-blend-mode: difference;
            }
            
            /* Smooth scrollbar */
            ::-webkit-scrollbar {
                width: 8px;
            }
            
            ::-webkit-scrollbar-track {
                background: var(--gfg-light);
            }
            
            ::-webkit-scrollbar-thumb {
                background: var(--gfg-primary);
                border-radius: 4px;
            }
            
            /* Navigation styles */
            .nav-link {
                position: relative;
                font-weight: 500;
                transition: color 0.3s ease;
            }
            
            .nav-link::after {
                content: '';
                position: absolute;
                bottom: -8px;
                left: 0;
                width: 0;
                height: 2px;
                background: var(--gfg-accent);
                transition: width 0.3s ease;
            }
            
            .nav-link:hover::after {
                width: 100%;
            }
            
            /* Button styles */
            .btn-primary {
                background: linear-gradient(135deg, var(--gfg-primary) 0%, var(--gfg-secondary) 100%);
                position: relative;
                overflow: hidden;
                transition: transform 0.3s ease;
            }
            
            .btn-primary:hover {
                transform: translateY(-2px);
            }
            
            .btn-primary::before {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
                transition: left 0.5s ease;
            }
            
            .btn-primary:hover::before {
                left: 100%;
            }
            
            /* Card hover effect */
            .service-card {
                background: #ffffff;
                border: 1px solid #e5e7eb;
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }
            
            .service-card:hover {
                transform: translateY(-10px);
                box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                border-color: var(--gfg-accent);
            }
            
            /* Number counter animation */
            .counter {
                font-family: 'Syne', sans-serif;
                font-weight: 800;
                background: linear-gradient(135deg, var(--gfg-primary) 0%, var(--gfg-accent) 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            
            /* Gradient text */
            .gradient-text {
                background: linear-gradient(135deg, var(--gfg-primary) 0%, var(--gfg-accent) 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            
            /* Image reveal animation */
            .image-reveal {
                position: relative;
                overflow: hidden;
            }
            
            .image-reveal::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--gfg-primary);
                transform: translateX(-100%);
                transition: transform 0.6s cubic-bezier(0.77, 0, 0.175, 1);
            }
            
            .image-reveal.active::before {
                transform: translateX(100%);
            }
            
            /* Section padding */
            .section-padding {
                padding: 100px 0;
            }
            
            @media (max-width: 768px) {
                .section-padding {
                    padding: 60px 0;
                }
            }
            
            /* Sticky section */
            .sticky-section {
                position: sticky;
                top: 0;
            }
            
            /* Text reveal animation */
            .text-reveal {
                overflow: hidden;
            }
            
            .text-reveal span {
                display: inline-block;
                transform: translateY(100%);
                transition: transform 0.6s cubic-bezier(0.77, 0, 0.175, 1);
            }
            
            .text-reveal.active span {
                transform: translateY(0);
            }
            
            /* Parallax effect */
            .parallax {
                will-change: transform;
            }
            
            /* Noise texture overlay */
            .noise::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                opacity: 0.03;
                background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' /%3E%3C/svg%3E");
            }
        </style>
    </head>
    <body>
        <!-- Custom Cursor -->
        <div class="cursor"></div>
        
        <!-- Navigation -->
        <nav class="fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
            <div class="max-w-7xl mx-auto px-6">
                <div class="flex justify-between items-center h-20">
                    <div class="flex items-center">
                        <img src="https://gfg.com.pk/wp-content/uploads/2019/09/gfglogo-300x58.png" alt="Ghulam Faruque Group" class="h-10">
                    </div>
                    
                    <div class="hidden md:flex items-center space-x-8">
                        <a href="#about" class="nav-link text-gray-700 hover:text-black transition">About</a>
                        <a href="#solutions" class="nav-link text-gray-700 hover:text-black transition">Solutions</a>
                        <a href="#companies" class="nav-link text-gray-700 hover:text-black transition">Companies</a>
                        <a href="#impact" class="nav-link text-gray-700 hover:text-black transition">Impact</a>
                        <a href="#sustainability" class="nav-link text-gray-700 hover:text-black transition">Sustainability</a>
                        <a href="#news" class="nav-link text-gray-700 hover:text-black transition">News</a>
                    </div>
                    
                    <div class="flex items-center space-x-4">
                        <button class="p-2 hover:bg-gray-100 rounded-full transition">
                            <i class="fas fa-search text-gray-700"></i>
                        </button>
                        <button class="btn-primary text-white px-6 py-3 rounded-full font-medium">
                            Get in Touch
                        </button>
                    </div>
                </div>
            </div>
        </nav>
        
        <!-- Hero Section - Viriya Style -->
        <section class="min-h-screen flex items-center relative overflow-hidden pt-20">
            <div class="absolute inset-0 z-0">
                <div class="grid grid-cols-3 h-full">
                    <div class="bg-gradient-to-br from-green-50 to-transparent"></div>
                    <div class="bg-gradient-to-b from-blue-50 to-transparent"></div>
                    <div class="bg-gradient-to-bl from-green-50 to-transparent"></div>
                </div>
            </div>
            
            <div class="max-w-7xl mx-auto px-6 relative z-10">
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div class="mb-6">
                            <span class="text-sm font-semibold text-gray-600 uppercase tracking-wider">Since 1964</span>
                        </div>
                        <h1 class="text-6xl md:text-7xl font-bold mb-6">
                            <span class="gradient-text">Fit for Purpose</span><br>
                            <span>Industrial Solutions</span>
                        </h1>
                        <p class="text-xl text-gray-600 mb-8 leading-relaxed">
                            We develop sustainable industrial solutions that power Pakistan's growth. 
                            From cement to packaging, sugar to engineering - we deliver excellence 
                            tailored to each sector's unique needs.
                        </p>
                        <div class="flex flex-wrap gap-4">
                            <button class="btn-primary text-white px-8 py-4 rounded-full font-medium">
                                Explore Our Solutions
                            </button>
                            <button class="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full font-medium hover:bg-gray-900 hover:text-white transition">
                                View Projects
                            </button>
                        </div>
                    </div>
                    
                    <div class="relative">
                        <div class="image-reveal rounded-2xl overflow-hidden">
                            <img src="https://gfg.com.pk/wp-content/uploads/2021/12/KHQ_3046.jpg" 
                                 alt="GFG Operations" 
                                 class="w-full h-auto rounded-2xl">
                        </div>
                        <div class="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-lg">
                            <p class="text-4xl font-bold gradient-text">60+</p>
                            <p class="text-sm text-gray-600">Years of Excellence</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Scroll indicator -->
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <div class="flex flex-col items-center">
                    <span class="text-xs uppercase tracking-wider text-gray-600 mb-2">Scroll</span>
                    <div class="w-px h-12 bg-gradient-to-b from-gray-400 to-transparent"></div>
                </div>
            </div>
        </section>
        
        <!-- Numbers Section - Like Viriya -->
        <section class="section-padding bg-gray-50">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4">GFG in Numbers</h2>
                    <p class="text-xl text-gray-600">Our impact across industries</p>
                </div>
                
                <div class="grid md:grid-cols-4 gap-8">
                    <div class="text-center">
                        <p class="text-5xl font-bold counter mb-2">4.2M</p>
                        <p class="text-gray-600 font-medium">Tons/Year</p>
                        <p class="text-sm text-gray-500">Cement Production Capacity</p>
                    </div>
                    <div class="text-center">
                        <p class="text-5xl font-bold counter mb-2">165M</p>
                        <p class="text-gray-600 font-medium">Bags/Year</p>
                        <p class="text-sm text-gray-500">Packaging Production</p>
                    </div>
                    <div class="text-center">
                        <p class="text-5xl font-bold counter mb-2">25K+</p>
                        <p class="text-gray-600 font-medium">Farmers</p>
                        <p class="text-sm text-gray-500">Agricultural Partners</p>
                    </div>
                    <div class="text-center">
                        <p class="text-5xl font-bold counter mb-2">10K+</p>
                        <p class="text-gray-600 font-medium">Employees</p>
                        <p class="text-sm text-gray-500">Across 6 Companies</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Fit for Purpose Section -->
        <section class="section-padding relative overflow-hidden">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <div class="mb-6">
                            <span class="text-sm font-semibold gradient-text uppercase tracking-wider">Our Approach</span>
                        </div>
                        <h2 class="text-5xl font-bold mb-6">
                            Fit for Purpose<br>
                            Brand Promise
                        </h2>
                        <p class="text-lg text-gray-600 mb-6 leading-relaxed">
                            For Ghulam Faruque Group, industrial excellence must be adapted to each reality. 
                            Our "fit for purpose" approach reflects our commitment to developing customized 
                            solutions that exactly meet every sector's needs.
                        </p>
                        <p class="text-lg text-gray-600 mb-8 leading-relaxed">
                            By simplifying access to quality infrastructure and sustainable production, 
                            we are building a path towards Pakistan's prosperous future.
                        </p>
                        <a href="#" class="inline-flex items-center text-lg font-medium gradient-text hover:opacity-80 transition">
                            Learn More About Our Approach 
                            <i class="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-4">
                        <div class="space-y-4">
                            <img src="https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-2.jpg" 
                                 alt="Cement Operations" 
                                 class="rounded-xl w-full h-48 object-cover">
                            <img src="https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-3.jpg" 
                                 alt="Sugar Mills" 
                                 class="rounded-xl w-full h-64 object-cover">
                        </div>
                        <div class="space-y-4 pt-8">
                            <img src="https://gfg.com.pk/wp-content/uploads/2021/10/GPPL-MainBanner.png" 
                                 alt="Engineering" 
                                 class="rounded-xl w-full h-64 object-cover">
                            <img src="https://gfg.com.pk/wp-content/uploads/2024/03/GAC-website-Title-Page.jpg" 
                                 alt="HVAC Solutions" 
                                 class="rounded-xl w-full h-48 object-cover">
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Companies Grid - Clean like Viriya -->
        <section id="companies" class="section-padding bg-gray-50">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4">Our Companies</h2>
                    <p class="text-xl text-gray-600">Six specialized ventures, one unified vision</p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8">
                    <!-- Cherat Cement -->
                    <div class="service-card p-8 rounded-2xl">
                        <div class="mb-6">
                            <img src="https://gfg.com.pk/cccl/wp-content/uploads/2019/11/logo.png" alt="Cherat Cement" class="h-12">
                        </div>
                        <h3 class="text-2xl font-bold mb-3">Cherat Cement</h3>
                        <p class="text-gray-600 mb-4">
                            State-of-the-art cement manufacturing with 3 production lines and 4.2M tons annual capacity.
                        </p>
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-semibold gradient-text">Manufacturing</span>
                            <a href="https://gfg.com.pk/cccl/" target="_blank" class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
                                <i class="fas fa-arrow-right text-sm"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Cherat Packaging -->
                    <div class="service-card p-8 rounded-2xl">
                        <div class="mb-6">
                            <img src="https://gfg.com.pk/cpl/wp-content/uploads/2019/09/CPL-Logo-Small.png" alt="Cherat Packaging" class="h-12">
                        </div>
                        <h3 class="text-2xl font-bold mb-3">Cherat Packaging</h3>
                        <p class="text-gray-600 mb-4">
                            Leading producer of PP and Kraft paper bags with 165M bags annual production.
                        </p>
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-semibold gradient-text">Packaging</span>
                            <a href="https://gfg.com.pk/cpl/" target="_blank" class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
                                <i class="fas fa-arrow-right text-sm"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Mirpurkhas Sugar Mills -->
                    <div class="service-card p-8 rounded-2xl">
                        <div class="mb-6">
                            <img src="https://gfg.com.pk/msm/wp-content/uploads/2019/09/MirpurkhasSugarMillsLimited-Small.png" alt="MSM" class="h-12">
                        </div>
                        <h3 class="text-2xl font-bold mb-3">Mirpurkhas Sugar Mills</h3>
                        <p class="text-gray-600 mb-4">
                            Pioneer sugar manufacturer supporting 25,000+ farmers with 12,500 TCD capacity.
                        </p>
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-semibold gradient-text">Agriculture</span>
                            <a href="https://gfg.com.pk/msm/" target="_blank" class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
                                <i class="fas fa-arrow-right text-sm"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Greaves Pakistan -->
                    <div class="service-card p-8 rounded-2xl">
                        <div class="mb-6">
                            <div class="h-12 flex items-center">
                                <span class="text-2xl font-bold text-gray-700">GREAVES</span>
                            </div>
                        </div>
                        <h3 class="text-2xl font-bold mb-3">Greaves Pakistan</h3>
                        <p class="text-gray-600 mb-4">
                            Engineering excellence with 500+ completed projects across 15+ industries.
                        </p>
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-semibold gradient-text">Engineering</span>
                            <a href="#" class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
                                <i class="fas fa-arrow-right text-sm"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Greaves Airconditioning -->
                    <div class="service-card p-8 rounded-2xl">
                        <div class="mb-6">
                            <img src="https://gfg.com.pk/gac/wp-content/uploads/2019/09/York-Logo.png" alt="York" class="h-10">
                        </div>
                        <h3 class="text-2xl font-bold mb-3">Greaves Airconditioning</h3>
                        <p class="text-gray-600 mb-4">
                            Exclusive York distributor providing nationwide HVAC solutions.
                        </p>
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-semibold gradient-text">HVAC</span>
                            <a href="https://gfg.com.pk/gac/" target="_blank" class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
                                <i class="fas fa-arrow-right text-sm"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- UniCol -->
                    <div class="service-card p-8 rounded-2xl">
                        <div class="mb-6">
                            <div class="h-12 flex items-center">
                                <span class="text-2xl font-bold text-purple-700">UNICOL</span>
                            </div>
                        </div>
                        <h3 class="text-2xl font-bold mb-3">UniCol Limited</h3>
                        <p class="text-gray-600 mb-4">
                            Specialized chemical manufacturing for diverse industrial applications.
                        </p>
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-semibold gradient-text">Chemicals</span>
                            <a href="#" class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
                                <i class="fas fa-arrow-right text-sm"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Sustainability Section -->
        <section id="sustainability" class="section-padding relative">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <img src="https://gfg.com.pk/cccl/wp-content/uploads/2020/01/P5180535-min-1024x768.jpg" 
                             alt="Sustainable Operations" 
                             class="rounded-2xl w-full">
                    </div>
                    <div>
                        <div class="mb-6">
                            <span class="text-sm font-semibold gradient-text uppercase tracking-wider">Sustainability</span>
                        </div>
                        <h2 class="text-5xl font-bold mb-6">
                            Building a<br>
                            Sustainable Future
                        </h2>
                        <p class="text-lg text-gray-600 mb-8 leading-relaxed">
                            We're committed to reducing our environmental footprint while maximizing 
                            our positive impact on communities. Through innovative technologies and 
                            sustainable practices, we're leading Pakistan's industrial transformation.
                        </p>
                        
                        <div class="space-y-6">
                            <div class="flex items-start">
                                <div class="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mr-4 flex-shrink-0">
                                    <i class="fas fa-leaf text-green-600"></i>
                                </div>
                                <div>
                                    <h4 class="font-semibold mb-1">Environmental Stewardship</h4>
                                    <p class="text-gray-600">Solar integration and energy-efficient production</p>
                                </div>
                            </div>
                            
                            <div class="flex items-start">
                                <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                                    <i class="fas fa-users text-blue-600"></i>
                                </div>
                                <div>
                                    <h4 class="font-semibold mb-1">Community Development</h4>
                                    <p class="text-gray-600">Supporting 25,000+ farmers and local communities</p>
                                </div>
                            </div>
                            
                            <div class="flex items-start">
                                <div class="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mr-4 flex-shrink-0">
                                    <i class="fas fa-recycle text-purple-600"></i>
                                </div>
                                <div>
                                    <h4 class="font-semibold mb-1">Circular Economy</h4>
                                    <p class="text-gray-600">Waste reduction and resource optimization</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- CTA Section -->
        <section class="section-padding bg-gradient-to-br from-green-900 to-blue-900 text-white relative overflow-hidden">
            <div class="absolute inset-0 noise"></div>
            <div class="max-w-4xl mx-auto px-6 text-center relative z-10">
                <h2 class="text-5xl font-bold mb-6">
                    Ready to Build Together?
                </h2>
                <p class="text-xl mb-8 opacity-90">
                    Partner with us to create sustainable industrial solutions that drive Pakistan's growth.
                </p>
                <div class="flex flex-wrap gap-4 justify-center">
                    <button class="bg-white text-gray-900 px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition">
                        Get in Touch
                    </button>
                    <button class="border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-gray-900 transition">
                        View Annual Report
                    </button>
                </div>
            </div>
        </section>
        
        <!-- Footer -->
        <footer class="bg-white py-16 border-t border-gray-100">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <img src="https://gfg.com.pk/wp-content/uploads/2019/09/gfglogo-300x58.png" alt="GFG" class="h-10 mb-6">
                        <p class="text-gray-600 text-sm">
                            Building Pakistan's industrial future through excellence and innovation since 1964.
                        </p>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Companies</h4>
                        <ul class="space-y-2 text-sm text-gray-600">
                            <li><a href="https://gfg.com.pk/cccl/" class="hover:text-black transition">Cherat Cement</a></li>
                            <li><a href="https://gfg.com.pk/cpl/" class="hover:text-black transition">Cherat Packaging</a></li>
                            <li><a href="https://gfg.com.pk/msm/" class="hover:text-black transition">Mirpurkhas Sugar Mills</a></li>
                            <li><a href="#" class="hover:text-black transition">Greaves Pakistan</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Quick Links</h4>
                        <ul class="space-y-2 text-sm text-gray-600">
                            <li><a href="#" class="hover:text-black transition">About Us</a></li>
                            <li><a href="#" class="hover:text-black transition">Investor Relations</a></li>
                            <li><a href="#" class="hover:text-black transition">Sustainability</a></li>
                            <li><a href="#" class="hover:text-black transition">Careers</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Contact</h4>
                        <p class="text-sm text-gray-600 mb-4">
                            Modern Motors House<br>
                            Beaumont Road, Karachi<br>
                            Pakistan
                        </p>
                        <p class="text-sm text-gray-600">
                            +92 21 3568 3566
                        </p>
                    </div>
                </div>
                
                <div class="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p class="text-sm text-gray-600">
                        © 2024 Ghulam Faruque Group. All rights reserved.
                    </p>
                    <div class="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" class="text-gray-400 hover:text-black transition">
                            <i class="fab fa-linkedin text-xl"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-black transition">
                            <i class="fab fa-facebook text-xl"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-black transition">
                            <i class="fab fa-twitter text-xl"></i>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
        
        <script>
            // Custom cursor
            const cursor = document.querySelector('.cursor');
            if (cursor) {
                document.addEventListener('mousemove', (e) => {
                    cursor.style.left = e.clientX - 20 + 'px';
                    cursor.style.top = e.clientY - 20 + 'px';
                });
                
                document.querySelectorAll('a, button').forEach(element => {
                    element.addEventListener('mouseenter', () => {
                        cursor.style.transform = 'scale(1.5)';
                        cursor.style.borderColor = 'var(--gfg-primary)';
                    });
                    
                    element.addEventListener('mouseleave', () => {
                        cursor.style.transform = 'scale(1)';
                        cursor.style.borderColor = 'var(--gfg-accent)';
                    });
                });
            }
            
            // GSAP Animations
            gsap.registerPlugin(ScrollTrigger);
            
            // Text reveal animations
            gsap.utils.toArray('.text-reveal').forEach(element => {
                gsap.from(element.children, {
                    y: 100,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.1,
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
            
            // Image reveal animations
            gsap.utils.toArray('.image-reveal').forEach(element => {
                gsap.to(element, {
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 80%',
                        onEnter: () => element.classList.add('active')
                    }
                });
            });
            
            // Counter animations
            gsap.utils.toArray('.counter').forEach(element => {
                const target = element.innerText;
                const isDecimal = target.includes('.');
                const number = parseFloat(target.replace(/[^0-9.]/g, ''));
                const suffix = target.replace(/[0-9.]/g, '');
                
                gsap.from(element, {
                    innerText: 0,
                    duration: 2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 80%'
                    },
                    onUpdate: function() {
                        const value = isDecimal ? 
                            this.targets()[0].innerText.toFixed(1) : 
                            Math.floor(this.targets()[0].innerText);
                        element.innerText = value + suffix;
                    }
                });
            });
            
            // Parallax effect
            gsap.utils.toArray('.parallax').forEach(element => {
                gsap.to(element, {
                    y: -100,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            });
            
            // Service cards stagger animation
            ScrollTrigger.batch('.service-card', {
                onEnter: batch => gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    stagger: 0.15,
                    overwrite: true
                }),
                onLeave: batch => gsap.to(batch, {
                    opacity: 0,
                    y: 100,
                    stagger: 0.15,
                    overwrite: true
                }),
                onEnterBack: batch => gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    stagger: 0.15,
                    overwrite: true
                }),
                onLeaveBack: batch => gsap.to(batch, {
                    opacity: 0,
                    y: -100,
                    stagger: 0.15,
                    overwrite: true
                })
            });
            
            // Set initial state
            gsap.set('.service-card', { opacity: 0, y: 100 });
            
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