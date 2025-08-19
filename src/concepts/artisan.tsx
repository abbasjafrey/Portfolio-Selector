import { Context } from 'hono'

export const artisanConcept = (c: Context) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="description" content="Ghulam Faruque Group - A curated portfolio of excellence. Bespoke ventures crafted with precision and purpose.">
        <title>Ghulam Faruque Group - Curated Excellence</title>
        
        <!-- Fonts -->
        <link href="https://fonts.googleapis.com/css2?family=Didot:wght@400;700&family=Bodoni+Moda:wght@400;700;900&family=Helvetica+Neue:wght@300;400;500;700&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Raleway:wght@200;300;400;500;600&display=swap" rel="stylesheet">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Icons -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <style>
            :root {
                --gfg-green: #1a4d2e;
                --gfg-blue: #1e3a5f;
                --gfg-cream: #faf8f3;
                --gfg-charcoal: #1a1a1a;
                --gfg-gold: #d4af37;
                --gfg-silver: #c0c0c0;
            }
            
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Raleway', sans-serif;
                background-color: var(--gfg-cream);
                color: var(--gfg-charcoal);
                overflow-x: hidden;
                font-weight: 300;
            }
            
            h1, h2, h3 {
                font-family: 'Cormorant Garamond', serif;
                font-weight: 300;
                letter-spacing: -0.02em;
            }
            
            /* Custom cursor */
            .cursor {
                width: 20px;
                height: 20px;
                border: 1px solid var(--gfg-charcoal);
                border-radius: 50%;
                position: fixed;
                pointer-events: none;
                transition: all 0.1s ease;
                z-index: 9999;
                mix-blend-mode: difference;
            }
            
            .cursor-follower {
                width: 8px;
                height: 8px;
                background: var(--gfg-gold);
                border-radius: 50%;
                position: fixed;
                pointer-events: none;
                transition: all 0.3s ease;
                z-index: 9998;
            }
            
            /* Magazine style text */
            .editorial-text {
                font-family: 'Cormorant Garamond', serif;
                font-weight: 300;
                line-height: 1.6;
                letter-spacing: 0.01em;
            }
            
            /* Luxury button */
            .luxury-button {
                position: relative;
                overflow: hidden;
                transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
            }
            
            .luxury-button::before {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 100%;
                background: var(--gfg-gold);
                transition: left 0.5s cubic-bezier(0.23, 1, 0.32, 1);
                z-index: -1;
            }
            
            .luxury-button:hover::before {
                left: 0;
            }
            
            .luxury-button:hover {
                color: var(--gfg-cream);
                border-color: var(--gfg-gold);
            }
            
            /* Gold accent line */
            .gold-line {
                background: linear-gradient(90deg, transparent, var(--gfg-gold), transparent);
                height: 1px;
                width: 100%;
            }
            
            /* Parallax image container */
            .parallax-container {
                position: relative;
                overflow: hidden;
            }
            
            .parallax-image {
                transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .parallax-container:hover .parallax-image {
                transform: scale(1.05);
            }
            
            /* Reveal animation */
            @keyframes revealUp {
                from {
                    opacity: 0;
                    transform: translateY(50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .reveal {
                opacity: 0;
                animation: revealUp 1s ease-out forwards;
            }
            
            .reveal-delay-1 { animation-delay: 0.2s; }
            .reveal-delay-2 { animation-delay: 0.4s; }
            .reveal-delay-3 { animation-delay: 0.6s; }
            
            /* Premium navigation */
            .nav-item {
                position: relative;
                font-weight: 400;
                letter-spacing: 0.1em;
                text-transform: uppercase;
                font-size: 0.75rem;
            }
            
            .nav-item::after {
                content: '';
                position: absolute;
                bottom: -5px;
                left: 0;
                width: 0;
                height: 0.5px;
                background: var(--gfg-gold);
                transition: width 0.3s ease;
            }
            
            .nav-item:hover::after {
                width: 100%;
            }
            
            /* Cinematic video overlay */
            .video-overlay {
                background: linear-gradient(180deg, 
                    rgba(26, 26, 26, 0.3) 0%, 
                    rgba(26, 26, 26, 0.5) 50%, 
                    rgba(26, 26, 26, 0.7) 100%);
            }
            
            /* Story card */
            .story-card {
                position: relative;
                overflow: hidden;
                cursor: pointer;
            }
            
            .story-card::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: linear-gradient(180deg, transparent 50%, rgba(26, 26, 26, 0.9) 100%);
                opacity: 0;
                transition: opacity 0.5s ease;
            }
            
            .story-card:hover::before {
                opacity: 1;
            }
            
            /* Smooth scroll */
            html {
                scroll-behavior: smooth;
            }
            
            /* Custom scrollbar */
            ::-webkit-scrollbar {
                width: 8px;
            }
            
            ::-webkit-scrollbar-track {
                background: var(--gfg-cream);
            }
            
            ::-webkit-scrollbar-thumb {
                background: var(--gfg-charcoal);
                border-radius: 0;
            }
            
            /* Letter spacing for headers */
            .luxury-heading {
                letter-spacing: -0.05em;
                line-height: 0.9;
            }
            
            /* Vertical text */
            .vertical-text {
                writing-mode: vertical-rl;
                text-orientation: mixed;
            }
            
            /* Number counter animation */
            @keyframes countUp {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            .counter {
                animation: countUp 1s ease-out;
            }
        </style>
    </head>
    <body>
        <!-- Custom Cursor -->
        <div class="cursor"></div>
        <div class="cursor-follower"></div>
        
        <!-- Premium Navigation -->
        <nav class="fixed w-full bg-white bg-opacity-95 backdrop-blur-sm z-40 px-12 py-6 border-b border-gray-200">
            <div class="max-w-7xl mx-auto flex justify-between items-center">
                <div class="flex items-center">
                    <div class="text-3xl font-light" style="font-family: 'Cormorant Garamond', serif; color: var(--gfg-charcoal);">
                        GFG
                    </div>
                </div>
                
                <div class="hidden md:flex space-x-12">
                    <a href="#atelier" class="nav-item text-gray-700 hover:text-black transition">Atelier</a>
                    <a href="#portfolio" class="nav-item text-gray-700 hover:text-black transition">Portfolio</a>
                    <a href="#heritage" class="nav-item text-gray-700 hover:text-black transition">Heritage</a>
                    <a href="#excellence" class="nav-item text-gray-700 hover:text-black transition">Excellence</a>
                    <a href="#vision" class="nav-item text-gray-700 hover:text-black transition">Vision</a>
                </div>
                
                <div class="flex items-center space-x-6">
                    <button class="text-gray-700 hover:text-black transition">
                        <i class="fas fa-search"></i>
                    </button>
                    <button class="luxury-button px-8 py-3 border border-gray-900 text-xs tracking-widest uppercase font-medium">
                        Inquire
                    </button>
                </div>
            </div>
        </nav>
        
        <!-- Cinematic Hero -->
        <section class="relative h-screen flex items-center justify-center">
            <div class="absolute inset-0 parallax-container">
                <video autoplay muted loop class="w-full h-full object-cover parallax-image">
                    <source src="https://player.vimeo.com/external/434045526.hd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=175" type="video/mp4">
                </video>
                <div class="video-overlay absolute inset-0"></div>
            </div>
            
            <div class="relative z-10 text-center text-white max-w-6xl mx-auto px-6">
                <div class="mb-8">
                    <span class="text-xs tracking-[0.3em] uppercase" style="color: var(--gfg-gold);">Since 1964</span>
                </div>
                
                <h1 class="text-7xl md:text-9xl luxury-heading mb-6 reveal">
                    Curated<br>
                    <span style="font-style: italic; font-weight: 300;">Excellence</span>
                </h1>
                
                <div class="gold-line w-32 mx-auto mb-6"></div>
                
                <p class="text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-12 reveal reveal-delay-1">
                    A bespoke portfolio of ventures, each crafted with precision and purpose
                </p>
                
                <div class="reveal reveal-delay-2">
                    <button class="luxury-button px-12 py-4 border border-white text-white text-xs tracking-[0.2em] uppercase">
                        Discover the Collection
                    </button>
                </div>
            </div>
            
            <!-- Scroll Indicator -->
            <div class="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-white">
                <div class="flex flex-col items-center">
                    <span class="text-xs tracking-[0.2em] uppercase mb-4">Scroll</span>
                    <div class="w-[1px] h-16 bg-white opacity-50"></div>
                </div>
            </div>
        </section>
        
        <!-- The Atelier -->
        <section id="atelier" class="py-32">
            <div class="max-w-7xl mx-auto px-12">
                <div class="grid md:grid-cols-2 gap-20 items-center">
                    <div>
                        <span class="text-xs tracking-[0.3em] uppercase text-gray-500">The Atelier</span>
                        <h2 class="text-6xl md:text-7xl luxury-heading mt-4 mb-8">
                            Where Vision<br>
                            Meets <em>Craft</em>
                        </h2>
                        <div class="gold-line w-24 mb-8"></div>
                        <p class="editorial-text text-xl leading-relaxed mb-8">
                            For six decades, the Ghulam Faruque Group has been synonymous with 
                            uncompromising quality and visionary leadership. Each venture in our 
                            portfolio represents a masterpiece of industrial artistry.
                        </p>
                        <p class="editorial-text text-lg leading-relaxed text-gray-600">
                            From the foundations of Pakistan's infrastructure to the innovations 
                            shaping tomorrow, our legacy is written in concrete, carved in sugar 
                            crystals, and woven into the fabric of progress.
                        </p>
                    </div>
                    
                    <div class="relative">
                        <div class="parallax-container rounded-none overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=1000&fit=crop" 
                                 alt="The Atelier" 
                                 class="w-full h-auto parallax-image filter grayscale contrast-125">
                        </div>
                        <div class="absolute -bottom-8 -left-8 bg-white p-8 shadow-2xl">
                            <span class="text-5xl font-light" style="font-family: 'Cormorant Garamond', serif;">60</span>
                            <p class="text-xs tracking-[0.2em] uppercase mt-2">Years of Excellence</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Portfolio Stories -->
        <section id="portfolio" class="py-32 bg-white">
            <div class="max-w-7xl mx-auto px-12">
                <div class="text-center mb-20">
                    <span class="text-xs tracking-[0.3em] uppercase text-gray-500">The Portfolio</span>
                    <h2 class="text-6xl md:text-7xl luxury-heading mt-4 mb-8">
                        Four Stories,<br>
                        <em>One Legacy</em>
                    </h2>
                    <div class="gold-line w-24 mx-auto"></div>
                </div>
                
                <!-- Story 1: Cherat Cement -->
                <div class="mb-32">
                    <div class="grid md:grid-cols-12 gap-8 items-center">
                        <div class="md:col-span-7">
                            <div class="story-card parallax-container">
                                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=800&fit=crop" 
                                     alt="Cherat Cement" 
                                     class="w-full parallax-image filter grayscale">
                                <div class="absolute bottom-0 left-0 p-12 text-white">
                                    <span class="text-xs tracking-[0.3em] uppercase opacity-80">Chapter One</span>
                                    <h3 class="text-5xl font-light mt-2" style="font-family: 'Cormorant Garamond', serif;">
                                        Cherat Cement
                                    </h3>
                                </div>
                            </div>
                        </div>
                        <div class="md:col-span-5 md:pl-12">
                            <div class="flex items-center mb-6">
                                <span class="text-6xl font-light mr-6" style="color: var(--gfg-gold);">01</span>
                                <div class="flex-1 gold-line"></div>
                            </div>
                            <h4 class="text-2xl mb-4" style="font-family: 'Cormorant Garamond', serif;">
                                The Foundation of Progress
                            </h4>
                            <p class="editorial-text text-lg leading-relaxed mb-6 text-gray-600">
                                Since 1985, Cherat Cement has been laying the groundwork for Pakistan's 
                                architectural ambitions. With a production capacity of 4.2 million tons 
                                annually, we don't just manufacture cement—we craft the substance of dreams.
                            </p>
                            <div class="flex space-x-8 mb-8">
                                <div>
                                    <p class="text-2xl font-light">4.2M</p>
                                    <p class="text-xs tracking-[0.2em] uppercase text-gray-500">Tons/Year</p>
                                </div>
                                <div>
                                    <p class="text-2xl font-light">12%</p>
                                    <p class="text-xs tracking-[0.2em] uppercase text-gray-500">Market Share</p>
                                </div>
                            </div>
                            <button class="luxury-button px-8 py-3 border border-gray-900 text-xs tracking-widest uppercase">
                                Explore Story
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Story 2: Cherat Packaging -->
                <div class="mb-32">
                    <div class="grid md:grid-cols-12 gap-8 items-center">
                        <div class="md:col-span-5 md:pr-12 order-2 md:order-1">
                            <div class="flex items-center mb-6">
                                <span class="text-6xl font-light mr-6" style="color: var(--gfg-gold);">02</span>
                                <div class="flex-1 gold-line"></div>
                            </div>
                            <h4 class="text-2xl mb-4" style="font-family: 'Cormorant Garamond', serif;">
                                The Art of Protection
                            </h4>
                            <p class="editorial-text text-lg leading-relaxed mb-6 text-gray-600">
                                Cherat Packaging transforms raw materials into sophisticated solutions. 
                                Producing 165 million bags annually, we protect what matters most—with 
                                elegance and environmental consciousness.
                            </p>
                            <div class="flex space-x-8 mb-8">
                                <div>
                                    <p class="text-2xl font-light">165M</p>
                                    <p class="text-xs tracking-[0.2em] uppercase text-gray-500">Bags/Year</p>
                                </div>
                                <div>
                                    <p class="text-2xl font-light">8</p>
                                    <p class="text-xs tracking-[0.2em] uppercase text-gray-500">Countries</p>
                                </div>
                            </div>
                            <button class="luxury-button px-8 py-3 border border-gray-900 text-xs tracking-widest uppercase">
                                Explore Story
                            </button>
                        </div>
                        <div class="md:col-span-7 order-1 md:order-2">
                            <div class="story-card parallax-container">
                                <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=800&fit=crop" 
                                     alt="Cherat Packaging" 
                                     class="w-full parallax-image filter grayscale">
                                <div class="absolute bottom-0 right-0 p-12 text-white text-right">
                                    <span class="text-xs tracking-[0.3em] uppercase opacity-80">Chapter Two</span>
                                    <h3 class="text-5xl font-light mt-2" style="font-family: 'Cormorant Garamond', serif;">
                                        Cherat Packaging
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Story 3: Mirpurkhas Sugar Mills -->
                <div class="mb-32">
                    <div class="grid md:grid-cols-12 gap-8 items-center">
                        <div class="md:col-span-7">
                            <div class="story-card parallax-container">
                                <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&h=800&fit=crop" 
                                     alt="Mirpurkhas Sugar Mills" 
                                     class="w-full parallax-image filter grayscale">
                                <div class="absolute bottom-0 left-0 p-12 text-white">
                                    <span class="text-xs tracking-[0.3em] uppercase opacity-80">Chapter Three</span>
                                    <h3 class="text-5xl font-light mt-2" style="font-family: 'Cormorant Garamond', serif;">
                                        Mirpurkhas Sugar
                                    </h3>
                                </div>
                            </div>
                        </div>
                        <div class="md:col-span-5 md:pl-12">
                            <div class="flex items-center mb-6">
                                <span class="text-6xl font-light mr-6" style="color: var(--gfg-gold);">03</span>
                                <div class="flex-1 gold-line"></div>
                            </div>
                            <h4 class="text-2xl mb-4" style="font-family: 'Cormorant Garamond', serif;">
                                Sweet Success, Refined
                            </h4>
                            <p class="editorial-text text-lg leading-relaxed mb-6 text-gray-600">
                                From field to refinery, Mirpurkhas Sugar Mills represents the alchemy 
                                of agriculture. Supporting 25,000 farmers, we transform sugarcane into 
                                the crystalline essence of sweetness.
                            </p>
                            <div class="flex space-x-8 mb-8">
                                <div>
                                    <p class="text-2xl font-light">12,500</p>
                                    <p class="text-xs tracking-[0.2em] uppercase text-gray-500">TCD Capacity</p>
                                </div>
                                <div>
                                    <p class="text-2xl font-light">25K+</p>
                                    <p class="text-xs tracking-[0.2em] uppercase text-gray-500">Farmers</p>
                                </div>
                            </div>
                            <button class="luxury-button px-8 py-3 border border-gray-900 text-xs tracking-widest uppercase">
                                Explore Story
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Story 4: Greaves Pakistan -->
                <div class="mb-32">
                    <div class="grid md:grid-cols-12 gap-8 items-center">
                        <div class="md:col-span-5 md:pr-12 order-2 md:order-1">
                            <div class="flex items-center mb-6">
                                <span class="text-6xl font-light mr-6" style="color: var(--gfg-gold);">04</span>
                                <div class="flex-1 gold-line"></div>
                            </div>
                            <h4 class="text-2xl mb-4" style="font-family: 'Cormorant Garamond', serif;">
                                Engineering Elegance
                            </h4>
                            <p class="editorial-text text-lg leading-relaxed mb-6 text-gray-600">
                                Greaves Pakistan brings precision engineering to life. With over 500 
                                projects completed, we don't just solve problems—we elevate solutions 
                                to an art form.
                            </p>
                            <div class="flex space-x-8 mb-8">
                                <div>
                                    <p class="text-2xl font-light">500+</p>
                                    <p class="text-xs tracking-[0.2em] uppercase text-gray-500">Projects</p>
                                </div>
                                <div>
                                    <p class="text-2xl font-light">15+</p>
                                    <p class="text-xs tracking-[0.2em] uppercase text-gray-500">Industries</p>
                                </div>
                            </div>
                            <button class="luxury-button px-8 py-3 border border-gray-900 text-xs tracking-widest uppercase">
                                Explore Story
                            </button>
                        </div>
                        <div class="md:col-span-7 order-1 md:order-2">
                            <div class="story-card parallax-container">
                                <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&h=800&fit=crop" 
                                     alt="Greaves Pakistan" 
                                     class="w-full parallax-image filter grayscale">
                                <div class="absolute bottom-0 right-0 p-12 text-white text-right">
                                    <span class="text-xs tracking-[0.3em] uppercase opacity-80">Chapter Four</span>
                                    <h3 class="text-5xl font-light mt-2" style="font-family: 'Cormorant Garamond', serif;">
                                        Greaves Pakistan
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Heritage Section -->
        <section id="heritage" class="py-32">
            <div class="max-w-7xl mx-auto px-12">
                <div class="text-center mb-20">
                    <span class="text-xs tracking-[0.3em] uppercase text-gray-500">Heritage</span>
                    <h2 class="text-6xl md:text-7xl luxury-heading mt-4 mb-8">
                        A Legacy<br>
                        <em>Carefully Crafted</em>
                    </h2>
                    <div class="gold-line w-24 mx-auto"></div>
                </div>
                
                <div class="grid md:grid-cols-3 gap-12">
                    <div class="text-center">
                        <div class="mb-8">
                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" 
                                 alt="Founder" 
                                 class="w-48 h-48 mx-auto rounded-full filter grayscale">
                        </div>
                        <h3 class="text-2xl mb-2" style="font-family: 'Cormorant Garamond', serif;">
                            Ghulam Faruque Khan
                        </h3>
                        <p class="text-xs tracking-[0.2em] uppercase text-gray-500 mb-4">Founder & Visionary</p>
                        <p class="editorial-text text-gray-600">
                            The architect of an industrial empire built on principles of excellence and integrity.
                        </p>
                    </div>
                    
                    <div class="text-center">
                        <div class="mb-8">
                            <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop" 
                                 alt="Chairman" 
                                 class="w-48 h-48 mx-auto rounded-full filter grayscale">
                        </div>
                        <h3 class="text-2xl mb-2" style="font-family: 'Cormorant Garamond', serif;">
                            Omar Faruque
                        </h3>
                        <p class="text-xs tracking-[0.2em] uppercase text-gray-500 mb-4">Chairman</p>
                        <p class="editorial-text text-gray-600">
                            Stewarding the legacy with grace while pioneering new frontiers of growth.
                        </p>
                    </div>
                    
                    <div class="text-center">
                        <div class="mb-8">
                            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop" 
                                 alt="CEO" 
                                 class="w-48 h-48 mx-auto rounded-full filter grayscale">
                        </div>
                        <h3 class="text-2xl mb-2" style="font-family: 'Cormorant Garamond', serif;">
                            Sarah Ahmed
                        </h3>
                        <p class="text-xs tracking-[0.2em] uppercase text-gray-500 mb-4">Chief Executive</p>
                        <p class="editorial-text text-gray-600">
                            Orchestrating operational excellence with an artist's attention to detail.
                        </p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Excellence Metrics -->
        <section id="excellence" class="py-32 bg-gradient-to-b from-gray-900 to-black text-white">
            <div class="max-w-7xl mx-auto px-12">
                <div class="text-center mb-20">
                    <span class="text-xs tracking-[0.3em] uppercase" style="color: var(--gfg-gold);">Excellence</span>
                    <h2 class="text-6xl md:text-7xl luxury-heading mt-4 mb-8">
                        Numbers of<br>
                        <em>Distinction</em>
                    </h2>
                    <div class="gold-line w-24 mx-auto"></div>
                </div>
                
                <div class="grid md:grid-cols-4 gap-12 mb-20">
                    <div class="text-center">
                        <p class="text-5xl font-light mb-4 counter" style="font-family: 'Cormorant Garamond', serif;">
                            1.2<span style="color: var(--gfg-gold);">B</span>
                        </p>
                        <p class="text-xs tracking-[0.2em] uppercase opacity-70">Annual Revenue PKR</p>
                    </div>
                    
                    <div class="text-center">
                        <p class="text-5xl font-light mb-4 counter" style="font-family: 'Cormorant Garamond', serif;">
                            28.5<span style="color: var(--gfg-gold);">%</span>
                        </p>
                        <p class="text-xs tracking-[0.2em] uppercase opacity-70">EBITDA Margin</p>
                    </div>
                    
                    <div class="text-center">
                        <p class="text-5xl font-light mb-4 counter" style="font-family: 'Cormorant Garamond', serif;">
                            22.3<span style="color: var(--gfg-gold);">%</span>
                        </p>
                        <p class="text-xs tracking-[0.2em] uppercase opacity-70">Return on Equity</p>
                    </div>
                    
                    <div class="text-center">
                        <p class="text-5xl font-light mb-4 counter" style="font-family: 'Cormorant Garamond', serif;">
                            A<span style="color: var(--gfg-gold);">+</span>
                        </p>
                        <p class="text-xs tracking-[0.2em] uppercase opacity-70">Credit Rating</p>
                    </div>
                </div>
                
                <div class="text-center">
                    <button class="luxury-button px-12 py-4 border border-white text-white text-xs tracking-[0.2em] uppercase">
                        Request Private Portfolio
                    </button>
                </div>
            </div>
        </section>
        
        <!-- Vision Section -->
        <section id="vision" class="py-32">
            <div class="max-w-6xl mx-auto px-12">
                <div class="grid md:grid-cols-2 gap-20 items-center">
                    <div>
                        <span class="text-xs tracking-[0.3em] uppercase text-gray-500">The Vision</span>
                        <h2 class="text-5xl md:text-6xl luxury-heading mt-4 mb-8">
                            Tomorrow's Legacy,<br>
                            <em>Today's Craft</em>
                        </h2>
                        <div class="gold-line w-24 mb-8"></div>
                        <p class="editorial-text text-xl leading-relaxed mb-8">
                            As we look toward the horizon, we see not just growth, but transformation. 
                            Our commitment to sustainable excellence guides every decision, every investment, 
                            every innovation.
                        </p>
                        <div class="space-y-6">
                            <div class="flex items-start">
                                <span class="text-2xl mr-4" style="color: var(--gfg-gold);">⟡</span>
                                <div>
                                    <h4 class="font-medium mb-2">Carbon Neutral by 2030</h4>
                                    <p class="text-sm text-gray-600">Leading the industry in environmental stewardship</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <span class="text-2xl mr-4" style="color: var(--gfg-gold);">⟡</span>
                                <div>
                                    <h4 class="font-medium mb-2">25 Global Markets</h4>
                                    <p class="text-sm text-gray-600">Expanding our footprint with careful curation</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <span class="text-2xl mr-4" style="color: var(--gfg-gold);">⟡</span>
                                <div>
                                    <h4 class="font-medium mb-2">Innovation Excellence</h4>
                                    <p class="text-sm text-gray-600">Investing in tomorrow's technologies today</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="relative">
                        <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=1000&fit=crop" 
                             alt="Vision" 
                             class="w-full filter grayscale contrast-125">
                        <div class="absolute -bottom-8 -right-8 bg-black text-white p-8">
                            <p class="text-6xl font-light" style="font-family: 'Cormorant Garamond', serif; color: var(--gfg-gold);">
                                2030
                            </p>
                            <p class="text-xs tracking-[0.2em] uppercase mt-2">Vision Realized</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Contact Section -->
        <section class="py-32 bg-black text-white">
            <div class="max-w-4xl mx-auto px-12 text-center">
                <h2 class="text-5xl md:text-6xl luxury-heading mb-8">
                    Begin Your<br>
                    <em style="color: var(--gfg-gold);">Journey</em>
                </h2>
                <div class="gold-line w-24 mx-auto mb-8"></div>
                <p class="editorial-text text-xl mb-12 opacity-80">
                    For inquiries about partnerships, investments, or our portfolio companies, 
                    we invite you to connect with our executive team.
                </p>
                <div class="flex flex-col md:flex-row gap-6 justify-center">
                    <button class="luxury-button px-12 py-4 border border-white text-white text-xs tracking-[0.2em] uppercase">
                        Schedule Consultation
                    </button>
                    <button class="px-12 py-4 bg-white text-black text-xs tracking-[0.2em] uppercase hover:bg-gray-100 transition">
                        Download Portfolio
                    </button>
                </div>
            </div>
        </section>
        
        <!-- Minimal Footer -->
        <footer class="py-12 px-12 bg-white">
            <div class="max-w-7xl mx-auto">
                <div class="flex flex-col md:flex-row justify-between items-center">
                    <div class="mb-8 md:mb-0">
                        <p class="text-3xl font-light mb-4" style="font-family: 'Cormorant Garamond', serif;">GFG</p>
                        <p class="text-xs tracking-[0.2em] uppercase text-gray-500">
                            Ghulam Faruque Group © 2024
                        </p>
                    </div>
                    
                    <div class="flex space-x-12 mb-8 md:mb-0">
                        <a href="#" class="text-xs tracking-[0.2em] uppercase text-gray-600 hover:text-black transition">
                            Privacy
                        </a>
                        <a href="#" class="text-xs tracking-[0.2em] uppercase text-gray-600 hover:text-black transition">
                            Terms
                        </a>
                        <a href="#" class="text-xs tracking-[0.2em] uppercase text-gray-600 hover:text-black transition">
                            Contact
                        </a>
                    </div>
                    
                    <div class="flex space-x-6">
                        <a href="#" class="text-gray-400 hover:text-black transition">
                            <i class="fab fa-linkedin"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-black transition">
                            <i class="fab fa-instagram"></i>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
        
        <script>
            // Custom cursor
            const cursor = document.querySelector('.cursor');
            const follower = document.querySelector('.cursor-follower');
            
            document.addEventListener('mousemove', (e) => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
                
                setTimeout(() => {
                    follower.style.left = e.clientX - 4 + 'px';
                    follower.style.top = e.clientY - 4 + 'px';
                }, 100);
            });
            
            // Cursor hover effects
            document.querySelectorAll('a, button').forEach(element => {
                element.addEventListener('mouseenter', () => {
                    cursor.style.transform = 'scale(1.5)';
                    follower.style.transform = 'scale(1.5)';
                });
                
                element.addEventListener('mouseleave', () => {
                    cursor.style.transform = 'scale(1)';
                    follower.style.transform = 'scale(1)';
                });
            });
            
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
            
            // Parallax scrolling
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const parallax = document.querySelectorAll('.parallax-image');
                
                parallax.forEach(element => {
                    const speed = 0.5;
                    element.style.transform = \`translateY(\${scrolled * speed}px) scale(1.1)\`;
                });
            });
            
            // Reveal on scroll
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('reveal');
                    }
                });
            }, observerOptions);
            
            document.querySelectorAll('section').forEach(section => {
                observer.observe(section);
            });
            
            // Number counter animation
            const counters = document.querySelectorAll('.counter');
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate');
                    }
                });
            }, { threshold: 0.5 });
            
            counters.forEach(counter => {
                counterObserver.observe(counter);
            });
        </script>
    </body>
    </html>
  `)
}