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
        <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@300;400;700;900&family=Source+Sans+Pro:wght@300;400;600;700&display=swap" rel="stylesheet">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Icons -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <style>
            :root {
                --gfg-green: #004d26;
                --gfg-blue: #003d7a;
                --gfg-gray: #f8f8f8;
                --gfg-dark: #1a1a1a;
                --gfg-gold: #b8860b;
            }
            
            body {
                font-family: 'Source Sans Pro', sans-serif;
                background-color: var(--gfg-gray);
                color: var(--gfg-dark);
            }
            
            h1, h2, h3 {
                font-family: 'Merriweather', serif;
                font-weight: 700;
            }
            
            .hero-overlay {
                background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,77,38,0.8) 100%);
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
            
            .heritage-image {
                filter: sepia(0.2) contrast(1.1);
            }
        </style>
    </head>
    <body>
        <!-- Navigation -->
        <nav class="fixed w-full bg-white shadow-lg z-50">
            <div class="max-w-7xl mx-auto px-6">
                <div class="flex justify-between items-center h-20">
                    <div class="flex items-center">
                        <img src="https://gfg.com.pk/wp-content/uploads/2019/09/gfglogo.png" alt="GFG Logo" class="h-10">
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
                        <button class="bg-gradient-to-r from-green-800 to-blue-900 text-white px-6 py-2 rounded hover:opacity-90 transition">
                            Investor Relations
                        </button>
                    </div>
                </div>
            </div>
        </nav>
        
        <!-- Hero Section with GFG Headquarters Image -->
        <section class="relative h-screen flex items-center justify-center overflow-hidden">
            <div class="absolute inset-0 z-0">
                <img src="https://gfg.com.pk/wp-content/uploads/2021/12/KHQ_3046.jpg" 
                     alt="Ghulam Faruque Group Operations" 
                     class="w-full h-full object-cover">
                <div class="hero-overlay absolute inset-0"></div>
            </div>
            
            <div class="relative z-10 text-center text-white max-w-5xl mx-auto px-6 fade-in-up">
                <h1 class="text-5xl md:text-7xl font-bold mb-6" style="font-weight: 900;">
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
                    <a href="#heritage" class="bg-white text-gray-900 px-8 py-4 rounded hover:bg-gray-100 transition font-semibold">
                        Explore Our Heritage
                    </a>
                    <a href="#financials" class="border-2 border-white text-white px-8 py-4 rounded hover:bg-white hover:text-gray-900 transition font-semibold">
                        View Annual Report 2024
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
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">PKR 91.2M</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Annual Revenue</p>
                    </div>
                    <div class="text-center">
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">10,000+</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Employees</p>
                    </div>
                    <div class="text-center">
                        <p class="text-3xl font-bold" style="color: var(--gfg-green);">6</p>
                        <p class="text-gray-600 text-sm uppercase tracking-wide">Major Companies</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Our Founder Section -->
        <section id="heritage" class="py-20">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4" style="color: var(--gfg-dark);">Our Founder's Vision</h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                        The foundation of an industrial empire built on excellence and integrity
                    </p>
                </div>
                
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <img src="https://gfg.com.pk/wp-content/uploads/2019/09/ceo.jpg" 
                             alt="Ghulam Faruque Khan - Founder" 
                             class="w-full rounded-lg shadow-xl">
                    </div>
                    <div>
                        <h3 class="text-3xl font-bold mb-4">Ghulam Faruque Khan</h3>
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
                        <div class="h-48" style="background: url('https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-2.jpg') center/cover;"></div>
                        <div class="p-8">
                            <img src="https://gfg.com.pk/cccl/wp-content/uploads/2019/11/logo.png" alt="Cherat Cement Logo" class="h-12 mb-4">
                            <h3 class="text-2xl font-bold mb-3">Cherat Cement Company Limited</h3>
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
                        <div class="h-48" style="background: url('https://gfg.com.pk/wp-content/uploads/2021/12/KHQ_3046.jpg') center/cover;"></div>
                        <div class="p-8">
                            <img src="https://gfg.com.pk/cpl/wp-content/uploads/2019/09/CPL-Logo-Small.png" alt="Cherat Packaging Logo" class="h-12 mb-4">
                            <h3 class="text-2xl font-bold mb-3">Cherat Packaging Limited</h3>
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
                        <div class="h-48" style="background: url('https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-3.jpg') center/cover;"></div>
                        <div class="p-8">
                            <img src="https://gfg.com.pk/msm/wp-content/uploads/2019/09/MirpurkhasSugarMillsLimited-Small.png" alt="MSM Logo" class="h-12 mb-4">
                            <h3 class="text-2xl font-bold mb-3">Mirpurkhas Sugar Mills Limited</h3>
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
                        <div class="h-48" style="background: url('https://gfg.com.pk/wp-content/uploads/2021/10/GPPL-MainBanner.png') center/cover;"></div>
                        <div class="p-8">
                            <h3 class="text-2xl font-bold mb-3">Greaves Pakistan (Pvt.) Limited</h3>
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
                        <div class="h-48" style="background: url('https://gfg.com.pk/wp-content/uploads/2024/03/GAC-website-Title-Page.jpg') center/cover;"></div>
                        <div class="p-8">
                            <h3 class="text-2xl font-bold mb-3">Greaves Airconditioning (Pvt.) Limited</h3>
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
                        <div class="h-48" style="background: url('https://gfg.com.pk/wp-content/uploads/2020/01/gfg-mainbanner-1.jpg') center/cover;"></div>
                        <div class="p-8">
                            <h3 class="text-2xl font-bold mb-3">UniCol Limited</h3>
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
                        <div class="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                            <img src="https://gfg.com.pk/cccl/wp-content/uploads/2020/10/Omar-Sb-150x150.jpg" 
                                 alt="Omar Faruque - Chairman" 
                                 class="w-full h-full object-cover scale-150">
                        </div>
                        <h3 class="text-xl font-bold mb-1">Mr. Omar Faruque</h3>
                        <p class="text-gray-600 mb-2">Chairman</p>
                        <p class="text-sm text-gray-500">Non-Executive Director, leading the group's strategic vision</p>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                            <img src="https://gfg.com.pk/cccl/wp-content/uploads/2020/10/Azam-Sb-150x150.jpg" 
                                 alt="Azam Faruque - CEO" 
                                 class="w-full h-full object-cover scale-150">
                        </div>
                        <h3 class="text-xl font-bold mb-1">Mr. Azam Faruque</h3>
                        <p class="text-gray-600 mb-2">Chief Executive Officer</p>
                        <p class="text-sm text-gray-500">Executive Director, driving operational excellence</p>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg bg-gray-200">
                            <div class="w-full h-full flex items-center justify-center">
                                <i class="fas fa-user text-6xl text-gray-400"></i>
                            </div>
                        </div>
                        <h3 class="text-xl font-bold mb-1">Mr. Yasir Masood</h3>
                        <p class="text-gray-600 mb-2">Chief Financial Officer</p>
                        <p class="text-sm text-gray-500">Ensuring financial strength and sustainable growth</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Vision & Mission -->
        <section class="py-20 bg-gradient-to-br from-green-900 to-blue-900 text-white">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid md:grid-cols-2 gap-12">
                    <div>
                        <h2 class="text-4xl font-bold mb-6">Our Vision</h2>
                        <p class="text-lg leading-relaxed">
                            To grow each of Our companies, and to venture into new lines of business, 
                            in keeping with Our core values and commitment to excellence with a view to 
                            ensuring value creation for Our stakeholders.
                        </p>
                    </div>
                    <div>
                        <h2 class="text-4xl font-bold mb-6">Our Mission</h2>
                        <ul class="space-y-3 text-lg">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle mt-1 mr-3 text-gold"></i>
                                Provide customers with quality products and services
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle mt-1 mr-3 text-gold"></i>
                                Pursue profitability, diversification and sustained growth
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle mt-1 mr-3 text-gold"></i>
                                Contribute to the socio-economic advancement of Pakistan
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle mt-1 mr-3 text-gold"></i>
                                Engage outstanding professionals in all spheres of activity
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle mt-1 mr-3 text-gold"></i>
                                Provide maximum returns to stakeholders & safeguard their interests
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Financial Highlights -->
        <section id="financials" class="py-20">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-5xl font-bold mb-4">Financial Performance</h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                        Consistent growth and strong financial performance across all business segments
                    </p>
                </div>
                
                <div class="grid md:grid-cols-4 gap-8 mb-12">
                    <div class="stat-card p-6 rounded-lg">
                        <p class="text-sm text-gray-600 uppercase tracking-wide mb-2">Market Capitalization</p>
                        <p class="text-3xl font-bold text-green-700">PKR 91.2M</p>
                        <p class="text-sm text-gray-500 mt-2">2024 Performance</p>
                    </div>
                    
                    <div class="stat-card p-6 rounded-lg">
                        <p class="text-sm text-gray-600 uppercase tracking-wide mb-2">Production Capacity</p>
                        <p class="text-3xl font-bold text-green-700">4.2M</p>
                        <p class="text-sm text-gray-500 mt-2">Tons/Year (Cement)</p>
                    </div>
                    
                    <div class="stat-card p-6 rounded-lg">
                        <p class="text-sm text-gray-600 uppercase tracking-wide mb-2">Credit Rating</p>
                        <p class="text-3xl font-bold text-green-700">A+</p>
                        <p class="text-sm text-gray-500 mt-2">PACRA Rating</p>
                    </div>
                    
                    <div class="stat-card p-6 rounded-lg">
                        <p class="text-sm text-gray-600 uppercase tracking-wide mb-2">PSX Listed</p>
                        <p class="text-3xl font-bold text-green-700">3</p>
                        <p class="text-sm text-gray-500 mt-2">Companies</p>
                    </div>
                </div>
                
                <div class="text-center">
                    <a href="#" class="bg-gradient-to-r from-green-700 to-blue-700 text-white px-8 py-4 rounded hover:opacity-90 transition font-semibold inline-block">
                        Download Annual Report 2024 <i class="fas fa-download ml-2"></i>
                    </a>
                </div>
            </div>
        </section>
        
        <!-- Contact Section -->
        <section id="contact" class="py-20 bg-gray-100">
            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center mb-12">
                    <h2 class="text-4xl font-bold mb-4">Get in Touch</h2>
                    <p class="text-xl text-gray-600">Connect with us for business inquiries and investor relations</p>
                </div>
                
                <div class="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                    <div class="bg-white p-8 rounded-lg shadow-lg">
                        <h3 class="text-2xl font-bold mb-6">Head Office</h3>
                        <div class="space-y-4">
                            <div class="flex items-start">
                                <i class="fas fa-map-marker-alt mt-1 mr-4 text-green-700"></i>
                                <div>
                                    <p class="font-semibold">Modern Motors House</p>
                                    <p class="text-gray-600">Beaumont Road, Karachi - 75530</p>
                                    <p class="text-gray-600">Pakistan</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <i class="fas fa-phone mt-1 mr-4 text-green-700"></i>
                                <div>
                                    <p class="text-gray-600">+92 21 3568 3566</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <i class="fas fa-envelope mt-1 mr-4 text-green-700"></i>
                                <div>
                                    <p class="text-gray-600">info@gfg.com.pk</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white p-8 rounded-lg shadow-lg">
                        <h3 class="text-2xl font-bold mb-6">Quick Links</h3>
                        <div class="grid grid-cols-2 gap-4">
                            <a href="https://gfg.com.pk" target="_blank" class="text-gray-700 hover:text-green-700 transition">
                                <i class="fas fa-globe mr-2"></i> Official Website
                            </a>
                            <a href="#" class="text-gray-700 hover:text-green-700 transition">
                                <i class="fas fa-file-alt mr-2"></i> Annual Reports
                            </a>
                            <a href="#" class="text-gray-700 hover:text-green-700 transition">
                                <i class="fas fa-chart-line mr-2"></i> Investor Relations
                            </a>
                            <a href="#" class="text-gray-700 hover:text-green-700 transition">
                                <i class="fas fa-briefcase mr-2"></i> Careers
                            </a>
                            <a href="#" class="text-gray-700 hover:text-green-700 transition">
                                <i class="fas fa-newspaper mr-2"></i> Press Releases
                            </a>
                            <a href="#" class="text-gray-700 hover:text-green-700 transition">
                                <i class="fas fa-leaf mr-2"></i> Sustainability
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Footer -->
        <footer class="bg-gray-900 text-white py-12">
            <div class="max-w-7xl mx-auto px-6">
                <div class="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <img src="https://gfg.com.pk/wp-content/uploads/2019/09/gfglogo.png" alt="GFG Logo" class="h-8 mb-4 brightness-0 invert">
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
                        <h4 class="font-semibold mb-4">Connect</h4>
                        <div class="flex space-x-4">
                            <a href="https://www.linkedin.com/company/ghulamfaruquegroup" target="_blank" class="text-gray-400 hover:text-white transition">
                                <i class="fab fa-linkedin text-xl"></i>
                            </a>
                            <a href="#" class="text-gray-400 hover:text-white transition">
                                <i class="fab fa-facebook text-xl"></i>
                            </a>
                            <a href="#" class="text-gray-400 hover:text-white transition">
                                <i class="fab fa-twitter text-xl"></i>
                            </a>
                        </div>
                    </div>
                </div>
                
                <div class="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; 2024 Ghulam Faruque Group. All rights reserved. | <a href="#" class="hover:text-white">Privacy Policy</a> | <a href="#" class="hover:text-white">Terms of Use</a></p>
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