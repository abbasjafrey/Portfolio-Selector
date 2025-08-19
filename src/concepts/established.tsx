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
        
        <!-- Fonts -->
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Open+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Icons -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <style>
            :root {
                --gfg-green: #1a4d2e;
                --gfg-blue: #1e3a5f;
                --gfg-gray: #f5f5f0;
                --gfg-dark: #0f1419;
                --gfg-gold: #c9a961;
            }
            
            body {
                font-family: 'Open Sans', sans-serif;
                background-color: var(--gfg-gray);
                color: var(--gfg-dark);
            }
            
            h1, h2, h3 {
                font-family: 'Playfair Display', serif;
            }
            
            .hero-overlay {
                background: linear-gradient(180deg, rgba(15,20,25,0.4) 0%, rgba(26,77,46,0.8) 100%);
            }
            
            .timeline-line {
                background: linear-gradient(180deg, var(--gfg-gold) 0%, var(--gfg-green) 100%);
            }
            
            .nav-item {
                position: relative;
                transition: color 0.3s ease;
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
            
            .stat-card {
                background: linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%);
                border-left: 4px solid var(--gfg-green);
            }
            
            .company-card {
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }
            
            .company-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 20px 40px rgba(0,0,0,0.15);
            }
            
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .fade-in-up {
                animation: fadeInUp 0.8s ease-out;
            }
            
            /* Sepia filter for heritage feel */
            .heritage-image {
                filter: sepia(0.3) contrast(1.1);
            }
        </style>
    </head>
    <body>
        <!-- Navigation -->
        <nav class="fixed w-full bg-white shadow-lg z-50">
            <div class="max-w-7xl mx-auto px-6">
                <div class="flex justify-between items-center h-20">
                    <div class="flex items-center">
                        <div class="text-2xl font-bold" style="color: var(--gfg-green);">
                            <span style="font-family: 'Playfair Display', serif;">GFG</span>
                        </div>
                    </div>
                    <div class="hidden md:flex space-x-8">
                        <a href="#heritage" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Heritage</a>
                        <a href="#companies" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Companies</a>
                        <a href="#leadership" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Leadership</a>
                        <a href="#financials" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Financials</a>
                        <a href="#sustainability" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Sustainability</a>
                        <a href="#investors" class="nav-item text-gray-700 hover:text-gray-900 font-medium">Investors</a>
                    </div>
                    <div class="flex items-center space-x-4">
                        <button class="text-gray-700 hover:text-gray-900">
                            <i class="fas fa-search"></i>
                        </button>
                        <button class="bg-gradient-to-r from-green-800 to-blue-900 text-white px-6 py-2 rounded hover:opacity-90 transition">
                            Contact
                        </button>
                    </div>
                </div>
            </div>
        </nav>
        
        <!-- Hero Section -->
        <section class="relative h-screen flex items-center justify-center overflow-hidden">
            <div class="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop" 
                     alt="Modern Motors House" 
                     class="w-full h-full object-cover heritage-image">
                <div class="hero-overlay absolute inset-0"></div>
            </div>
            
            <div class="relative z-10 text-center text-white max-w-5xl mx-auto px-6 fade-in-up">
                <h1 class="text-6xl md:text-7xl font-bold mb-6" style="font-weight: 900;">
                    Building Tomorrow's Pakistan
                </h1>
                <div class="w-24 h-1 mx-auto mb-6" style="background-color: var(--gfg-gold);"></div>
                <p class="text-xl md:text-2xl mb-8 font-light">
                    Since 1964, a legacy of innovation, trust, and excellence
                </p>
                <div class="flex flex-col md:flex-row gap-4 justify-center">
                    <a href="#heritage" class="bg-white text-gray-900 px-8 py-4 rounded hover:bg-gray-100 transition font-semibold">
                        Explore Our Heritage
                    </a>
                    <a href="#financials" class="border-2 border-white text-white px-8 py-4 rounded hover:bg-white hover:text-gray-900 transition font-semibold">
                        View Annual Report
                    </a>
                </div>
            </div>
            
            <!-- Scroll Indicator -->
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
                <i class="fas fa-chevron-down text-2xl"></i>
            </div>
        </section>
        
        <!-- Key Metrics Bar -->
        <section class="bg-white py-8 shadow-md">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div class="text-center">
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">60+</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Years of Excellence</p>
                    </div>
                    <div class="text-center">
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">PKR 1.2B</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Annual Revenue</p>
                    </div>
                    <div class="text-center">
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">10,000+</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Employees</p>
                    </div>
                    <div class="text-center">
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">15</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Countries Served</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Heritage Timeline -->
        <section id="heritage" class="py-20">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4" style="color: var(--gfg-dark);">Our Heritage</h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                        A journey of visionary leadership and unwavering commitment to Pakistan's industrial growth
                    </p>
                </div>
                
                <div class="relative">
                    <!-- Timeline Line -->
                    <div class="absolute left-1/2 transform -translate-x-1/2 h-full w-1 timeline-line"></div>
                    
                    <!-- Timeline Items -->
                    <div class="space-y-16">
                        <!-- 1964 -->
                        <div class="flex items-center">
                            <div class="w-1/2 pr-8 text-right">
                                <h3 class="text-2xl font-bold mb-2">Foundation</h3>
                                <p class="text-gray-600">Ghulam Faruque Khan establishes the group with a vision to contribute to Pakistan's industrial development</p>
                            </div>
                            <div class="w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10" style="background-color: var(--gfg-gold);">
                                <span class="text-white font-bold text-xs">1964</span>
                            </div>
                            <div class="w-1/2 pl-8">
                                <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400&h=250&fit=crop" 
                                     alt="Foundation" 
                                     class="rounded-lg shadow-lg heritage-image">
                            </div>
                        </div>
                        
                        <!-- 1985 -->
                        <div class="flex items-center">
                            <div class="w-1/2 pr-8 text-right">
                                <img src="https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=400&h=250&fit=crop" 
                                     alt="Expansion" 
                                     class="rounded-lg shadow-lg heritage-image ml-auto">
                            </div>
                            <div class="w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10" style="background-color: var(--gfg-green);">
                                <span class="text-white font-bold text-xs">1985</span>
                            </div>
                            <div class="w-1/2 pl-8">
                                <h3 class="text-2xl font-bold mb-2">Expansion</h3>
                                <p class="text-gray-600">Cherat Cement Company becomes Pakistan's leading cement manufacturer</p>
                            </div>
                        </div>
                        
                        <!-- 2000 -->
                        <div class="flex items-center">
                            <div class="w-1/2 pr-8 text-right">
                                <h3 class="text-2xl font-bold mb-2">Diversification</h3>
                                <p class="text-gray-600">Entry into packaging and sugar industries, establishing market leadership</p>
                            </div>
                            <div class="w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10" style="background-color: var(--gfg-blue);">
                                <span class="text-white font-bold text-xs">2000</span>
                            </div>
                            <div class="w-1/2 pl-8">
                                <img src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=400&h=250&fit=crop" 
                                     alt="Diversification" 
                                     class="rounded-lg shadow-lg heritage-image">
                            </div>
                        </div>
                        
                        <!-- Today -->
                        <div class="flex items-center">
                            <div class="w-1/2 pr-8 text-right">
                                <img src="https://images.unsplash.com/photo-1664906225771-ad3c3c585c4a?w=400&h=250&fit=crop" 
                                     alt="Today" 
                                     class="rounded-lg shadow-lg heritage-image ml-auto">
                            </div>
                            <div class="w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10" style="background-color: var(--gfg-gold);">
                                <span class="text-white font-bold text-xs">Today</span>
                            </div>
                            <div class="w-1/2 pl-8">
                                <h3 class="text-2xl font-bold mb-2">Global Leadership</h3>
                                <p class="text-gray-600">A conglomerate of excellence serving 15 countries with sustainable solutions</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Portfolio Companies -->
        <section id="companies" class="py-20 bg-white">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4" style="color: var(--gfg-dark);">Our Companies</h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                        A diversified portfolio of industry leaders driving Pakistan's economic growth
                    </p>
                </div>
                
                <div class="grid md:grid-cols-2 gap-8">
                    <!-- Cherat Cement -->
                    <div class="company-card bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                        <div class="h-48 bg-gradient-to-br from-green-800 to-green-600"></div>
                        <div class="p-8">
                            <h3 class="text-2xl font-bold mb-3">Cherat Cement Company</h3>
                            <p class="text-gray-600 mb-4">
                                Pakistan's premier cement manufacturer with state-of-the-art production facilities and sustainable practices.
                            </p>
                            <div class="flex justify-between items-center mb-4">
                                <div>
                                    <p class="text-sm text-gray-500">Established</p>
                                    <p class="font-bold">1985</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Capacity</p>
                                    <p class="font-bold">4.2M Tons/Year</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Market Share</p>
                                    <p class="font-bold">12%</p>
                                </div>
                            </div>
                            <a href="#" class="text-green-700 font-semibold hover:text-green-800 transition">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Cherat Packaging -->
                    <div class="company-card bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                        <div class="h-48 bg-gradient-to-br from-blue-800 to-blue-600"></div>
                        <div class="p-8">
                            <h3 class="text-2xl font-bold mb-3">Cherat Packaging Limited</h3>
                            <p class="text-gray-600 mb-4">
                                Leading manufacturer of PP and kraft paper bags, serving domestic and international markets.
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
                                    <p class="text-sm text-gray-500">Export Markets</p>
                                    <p class="font-bold">8 Countries</p>
                                </div>
                            </div>
                            <a href="#" class="text-blue-700 font-semibold hover:text-blue-800 transition">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Mirpurkhas Sugar Mills -->
                    <div class="company-card bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                        <div class="h-48 bg-gradient-to-br from-amber-700 to-amber-500"></div>
                        <div class="p-8">
                            <h3 class="text-2xl font-bold mb-3">Mirpurkhas Sugar Mills Limited</h3>
                            <p class="text-gray-600 mb-4">
                                Premier sugar manufacturing facility contributing to Pakistan's agricultural economy.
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
                                    <p class="text-sm text-gray-500">Farmers Supported</p>
                                    <p class="font-bold">25,000+</p>
                                </div>
                            </div>
                            <a href="#" class="text-amber-700 font-semibold hover:text-amber-800 transition">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Greaves Pakistan -->
                    <div class="company-card bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                        <div class="h-48 bg-gradient-to-br from-gray-800 to-gray-600"></div>
                        <div class="p-8">
                            <h3 class="text-2xl font-bold mb-3">Greaves Pakistan Private Limited</h3>
                            <p class="text-gray-600 mb-4">
                                Engineering excellence providing innovative solutions for industrial and infrastructure sectors.
                            </p>
                            <div class="flex justify-between items-center mb-4">
                                <div>
                                    <p class="text-sm text-gray-500">Established</p>
                                    <p class="font-bold">1979</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Projects</p>
                                    <p class="font-bold">500+</p>
                                </div>
                                <div>
                                    <p class="text-sm text-gray-500">Industries Served</p>
                                    <p class="font-bold">15+</p>
                                </div>
                            </div>
                            <a href="#" class="text-gray-700 font-semibold hover:text-gray-800 transition">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Leadership Section -->
        <section id="leadership" class="py-20">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4" style="color: var(--gfg-dark);">Leadership</h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                        Visionary leaders committed to excellence and sustainable growth
                    </p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8">
                    <div class="text-center">
                        <div class="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" 
                                 alt="Chairman" 
                                 class="w-full h-full object-cover heritage-image">
                        </div>
                        <h3 class="text-xl font-bold mb-1">Omar Faruque</h3>
                        <p class="text-gray-600 mb-2">Chairman</p>
                        <p class="text-sm text-gray-500">Leading the group's strategic vision and global expansion</p>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop" 
                                 alt="CEO" 
                                 class="w-full h-full object-cover heritage-image">
                        </div>
                        <h3 class="text-xl font-bold mb-1">Azam Faruque</h3>
                        <p class="text-gray-600 mb-2">Chief Executive Officer</p>
                        <p class="text-sm text-gray-500">Driving operational excellence and innovation</p>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" 
                                 alt="CFO" 
                                 class="w-full h-full object-cover heritage-image">
                        </div>
                        <h3 class="text-xl font-bold mb-1">Sarah Ahmed</h3>
                        <p class="text-gray-600 mb-2">Chief Financial Officer</p>
                        <p class="text-sm text-gray-500">Ensuring financial strength and sustainable growth</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Financial Highlights -->
        <section id="financials" class="py-20 bg-gradient-to-br from-green-900 to-blue-900 text-white">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4">Financial Highlights</h2>
                    <p class="text-xl opacity-90 max-w-3xl mx-auto">
                        Consistent growth and strong financial performance across all business segments
                    </p>
                </div>
                
                <div class="grid md:grid-cols-4 gap-8 mb-12">
                    <div class="stat-card p-6 rounded-lg">
                        <p class="text-sm text-gray-600 uppercase tracking-wide mb-2">Revenue Growth</p>
                        <p class="text-3xl font-bold text-green-700">+12%</p>
                        <p class="text-sm text-gray-500 mt-2">Year-over-Year</p>
                    </div>
                    
                    <div class="stat-card p-6 rounded-lg">
                        <p class="text-sm text-gray-600 uppercase tracking-wide mb-2">EBITDA Margin</p>
                        <p class="text-3xl font-bold text-green-700">28.5%</p>
                        <p class="text-sm text-gray-500 mt-2">Industry Leading</p>
                    </div>
                    
                    <div class="stat-card p-6 rounded-lg">
                        <p class="text-sm text-gray-600 uppercase tracking-wide mb-2">Return on Equity</p>
                        <p class="text-3xl font-bold text-green-700">22.3%</p>
                        <p class="text-sm text-gray-500 mt-2">5-Year Average</p>
                    </div>
                    
                    <div class="stat-card p-6 rounded-lg">
                        <p class="text-sm text-gray-600 uppercase tracking-wide mb-2">Dividend Yield</p>
                        <p class="text-3xl font-bold text-green-700">6.8%</p>
                        <p class="text-sm text-gray-500 mt-2">Consistent Returns</p>
                    </div>
                </div>
                
                <div class="text-center">
                    <a href="#" class="bg-white text-gray-900 px-8 py-4 rounded hover:bg-gray-100 transition font-semibold inline-block">
                        Download Annual Report 2024 <i class="fas fa-download ml-2"></i>
                    </a>
                </div>
            </div>
        </section>
        
        <!-- Footer -->
        <footer class="bg-gray-900 text-white py-12">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 class="text-2xl font-bold mb-4" style="font-family: 'Playfair Display', serif;">GFG</h3>
                        <p class="text-gray-400 text-sm">
                            Building Pakistan's future through industrial excellence and sustainable growth.
                        </p>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Quick Links</h4>
                        <ul class="space-y-2 text-sm text-gray-400">
                            <li><a href="#" class="hover:text-white transition">About Us</a></li>
                            <li><a href="#" class="hover:text-white transition">Our Companies</a></li>
                            <li><a href="#" class="hover:text-white transition">Investor Relations</a></li>
                            <li><a href="#" class="hover:text-white transition">Careers</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Resources</h4>
                        <ul class="space-y-2 text-sm text-gray-400">
                            <li><a href="#" class="hover:text-white transition">Annual Reports</a></li>
                            <li><a href="#" class="hover:text-white transition">Sustainability Report</a></li>
                            <li><a href="#" class="hover:text-white transition">Press Releases</a></li>
                            <li><a href="#" class="hover:text-white transition">Media Kit</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold mb-4">Contact</h4>
                        <p class="text-sm text-gray-400 mb-2">
                            Modern Motors House<br>
                            Beaumont Road, Karachi<br>
                            Pakistan
                        </p>
                        <p class="text-sm text-gray-400">
                            Tel: +92 21 3567 0000<br>
                            Email: info@gfg.com.pk
                        </p>
                    </div>
                </div>
                
                <div class="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; 2024 Ghulam Faruque Group. All rights reserved. | Privacy Policy | Terms of Use</p>
                </div>
            </div>
        </footer>
        
        <script>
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
            
            // Parallax effect for hero image
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const parallax = document.querySelector('.hero-overlay');
                if (parallax) {
                    parallax.style.transform = \`translateY(\${scrolled * 0.5}px)\`;
                }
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