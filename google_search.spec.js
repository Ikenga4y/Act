<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>National Health & Relief Grant Portal</title>
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: {
                            50: '#f0fdf4',
                            100: '#dcfce7',
                            600: '#16a34a',
                            700: '#15803d',
                            800: '#166534',
                            900: '#14532d',
                        },
                        gold: {
                            400: '#fbbf24',
                            500: '#f59e0b',
                            600: '#d97706',
                        }
                    }
                }
            }
        }
    </script>
    <!-- Font Awesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        body { font-family: 'Inter', sans-serif; }
    </style>
</head>
<body class="bg-slate-50 text-slate-800 antialiased min-h-screen flex flex-col justify-between">

    <!-- Navigation Bar -->
    <header class="bg-brand-900 text-white sticky top-0 z-30 shadow-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-gold-500 text-brand-900 rounded-lg flex items-center justify-center font-bold text-xl shadow-inner">
                    <i class="fa-solid fa-hand-holding-medical"></i>
                </div>
                <div>
                    <span class="text-lg font-bold tracking-tight block">HEALTH & RELIEF GRANT</span>
                    <span class="text-xs text-brand-100 font-light tracking-wide uppercase">National Support Framework</span>
                </div>
            </div>
            
            <nav class="flex items-center space-x-6 text-sm font-medium">
                <a href="#about" class="hover:text-gold-400 transition-colors">Overview</a>
                <a href="#eligibility" class="hover:text-gold-400 transition-colors">Eligibility Quiz</a>
                <a href="#tracker" class="hover:text-gold-400 transition-colors">Track Status</a>
                <button onclick="openModal()" class="bg-gold-500 hover:bg-gold-400 text-brand-900 font-semibold px-4 py-2 rounded-md transition-all shadow hover:shadow-lg text-sm">
                    Apply Now
                </button>
            </nav>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white py-16 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div class="max-w-4xl mx-auto text-center relative z-10">
            <span class="inline-block bg-brand-800/80 border border-brand-600 text-gold-400 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4 tracking-wider uppercase">
                Humanitarian Aid Portal
            </span>
            <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
                Empowering Communities Through Direct Financial Support
            </h1>
            <p class="text-slate-200 text-base sm:text-lg mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                Check eligibility, complete your multi-stage verification, and monitor application review statuses directly through our consolidated interactive system.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button onclick="openModal()" class="w-full sm:w-auto bg-gold-500 hover:bg-gold-400 text-brand-900 font-bold px-8 py-3.5 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 text-base">
                    Start New Application
                </button>
                <a href="#tracker" class="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium px-6 py-3.5 rounded-lg transition-colors text-base text-center">
                    Check Existing Status
                </a>
            </div>
        </div>
    </section>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 flex-grow">

        <!-- Program Overview Cards -->
        <section id="about" class="scroll-mt-24">
            <div class="text-center mb-10">
                <h2 class="text-2xl sm:text-3xl font-bold text-slate-900">Program Structure</h2>
                <p class="text-slate-600 mt-2 text-sm sm:text-base">Designed for transparent, streamlined assistance delivery.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div class="w-12 h-12 bg-brand-50 text-brand-700 rounded-lg flex items-center justify-center text-xl mb-4">
                        <i class="fa-solid fa-user-shield"></i>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900 mb-2">Verified Eligibility</h3>
                    <p class="text-slate-600 text-sm leading-relaxed">
                        Criteria-driven evaluation ensures direct aid reaches qualified households, healthcare workers, and small local businesses.
                    </p>
                </div>

                <div class="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div class="w-12 h-12 bg-brand-50 text-brand-700 rounded-lg flex items-center justify-center text-xl mb-4">
                        <i class="fa-solid fa-file-invoice"></i>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900 mb-2">Transparent Tracking</h3>
                    <p class="text-slate-600 text-sm leading-relaxed">
                        Every applicant receives a unique reference code to track validation progress across all standard operational review phases.
                    </p>
                </div>

                <div class="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div class="w-12 h-12 bg-brand-50 text-brand-700 rounded-lg flex items-center justify-center text-xl mb-4">
                        <i class="fa-solid fa-bolt"></i>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900 mb-2">Instant Assessment</h3>
                    <p class="text-slate-600 text-sm leading-relaxed">
                        Complete your pre-screening online in minutes with our interactive qualification utility before formal submission.
                    </p>
                </div>
            </div>
        </section>

        <!-- Interactive Eligibility Checker Quiz -->
        <section id="eligibility" class="bg-slate-100 rounded-2xl p-6 sm:p-10 border border-slate-200 scroll-mt-24">
            <div class="max-w-2xl mx-auto">
                <div class="text-center mb-6">
                    <span class="text-brand-700 font-semibold text-xs uppercase tracking-wider">Quick Pre-Screening</span>
                    <h2 class="text-2xl font-bold text-slate-900 mt-1">Interactive Eligibility Checker</h2>
                    <p class="text-slate-600 text-sm mt-1">Answer 3 brief questions to verify your qualification criteria.</p>
                </div>

                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm" id="quizContainer">
                    <div id="quizStep1" class="space-y-4">
                        <p class="font-semibold text-slate-800 text-base">1. What primary category of support are you seeking?</p>
                        <div class="space-y-2">
                            <label class="flex items-center p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                                <input type="radio" name="q1" value="individual" class="accent-brand-700 h-4 w-4">
                                <span class="ml-3 text-sm text-slate-700">Individual Household Relief</span>
                            </label>
                            <label class="flex items-center p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                                <input type="radio" name="q1" value="healthcare" class="accent-brand-700 h-4 w-4">
                                <span class="ml-3 text-sm text-slate-700">Healthcare Worker Assistance</span>
                            </label>
                            <label class="flex items-center p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                                <input type="radio" name="q1" value="business" class="accent-brand-700 h-4 w-4">
                                <span class="ml-3 text-sm text-slate-700">Small Business / Micro-enterprise Support</span>
                            </label>
                        </div>
                        <button onclick="nextQuizStep(2)" class="w-full bg-brand-800 hover:bg-brand-700 text-white font-medium py-2.5 rounded-lg transition-colors text-sm">Next Step</button>
                    </div>

                    <div id="quizStep2" class="space-y-4 hidden">
                        <p class="font-semibold text-slate-800 text-base">2. Are you a registered resident in an eligible support district?</p>
                        <div class="space-y-2">
                            <label class="flex items-center p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                                <input type="radio" name="q2" value="yes" class="accent-brand-700 h-4 w-4">
                                <span class="ml-3 text-sm text-slate-700">Yes, full resident</span>
                            </label>
                            <label class="flex items-center p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                                <input type="radio" name="q2" value="no" class="accent-brand-700 h-4 w-4">
                                <span class="ml-3 text-sm text-slate-700">No / Non-resident</span>
                            </label>
                        </div>
                        <div class="flex gap-3">
                            <button onclick="nextQuizStep(1)" class="w-1/3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium py-2.5 rounded-lg text-sm">Back</button>
                            <button onclick="nextQuizStep(3)" class="w-2/3 bg-brand-800 hover:bg-brand-700 text-white font-medium py-2.5 rounded-lg text-sm">Next Step</button>
                        </div>
                    </div>

                    <div id="quizStep3" class="space-y-4 hidden">
                        <p class="font-semibold text-slate-800 text-base">3. Has your household/organization received this grant previously in the past 12 months?</p>
                        <div class="space-y-2">
                            <label class="flex items-center p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                                <input type="radio" name="q3" value="no" class="accent-brand-700 h-4 w-4">
                                <span class="ml-3 text-sm text-slate-700">No, this is my first application</span>
                            </label>
                            <label class="flex items-center p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                                <input type="radio" name="q3" value="yes" class="accent-brand-700 h-4 w-4">
                                <span class="ml-3 text-sm text-slate-700">Yes, already received grant funding</span>
                            </label>
                        </div>
                        <div class="flex gap-3">
                            <button onclick="nextQuizStep(2)" class="w-1/3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium py-2.5 rounded-lg text-sm">Back</button>
                            <button onclick="evaluateQuiz()" class="w-2/3 bg-brand-800 hover:bg-brand-700 text-white font-medium py-2.5 rounded-lg text-sm">Check Result</button>
                        </div>
                    </div>

                    <div id="quizResult" class="hidden text-center py-4">
                        <div id="eligibleResult" class="hidden">
                            <div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-xl mb-3">
                                <i class="fa-solid fa-circle-check"></i>
                            </div>
                            <h3 class="text-lg font-bold text-slate-900">You appear Eligible!</h3>
                            <p class="text-slate-600 text-sm my-2">Your answers match standard program requirements.</p>
                            <button onclick="openModal()" class="mt-3 bg-gold-500 hover:bg-gold-400 text-brand-900 font-bold px-6 py-2.5 rounded-lg text-sm shadow">
                                Proceed to Application
                            </button>
                        </div>
                        <div id="ineligibleResult" class="hidden">
                            <div class="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto text-xl mb-3">
                                <i class="fa-solid fa-triangle-exclamation"></i>
                            </div>
                            <h3 class="text-lg font-bold text-slate-900">Criteria Review Needed</h3>
                            <p class="text-slate-600 text-sm my-2">Based on your selections, you may not meet standard eligibility requirements for this specific cycle.</p>
                            <button onclick="resetQuiz()" class="mt-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium px-5 py-2 rounded-lg text-sm">
                                Retake Quiz
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Status Tracking Dashboard Search -->
        <section id="tracker" class="scroll-mt-24">
            <div class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
                <div class="max-w-xl mx-auto text-center">
                    <div class="w-12 h-12 bg-brand-50 text-brand-800 rounded-lg flex items-center justify-center text-xl mx-auto mb-3">
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </div>
                    <h2 class="text-2xl font-bold text-slate-900">Application Status Tracker</h2>
                    <p class="text-slate-600 text-sm mt-1 mb-6">Enter your reference code (e.g., <code class="bg-slate-100 px-1.5 py-0.5 rounded text-brand-800 font-mono">NRG-84920</code>) to verify submission status.</p>

                    <form onsubmit="trackApplication(event)" class="flex flex-col sm:flex-row gap-3">
                        <input type="text" id="trackerInput" required placeholder="Enter Ref Code (e.g., NRG-12345)" class="flex-grow border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600">
                        <button type="submit" class="bg-brand-800 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-lg text-sm transition-colors flex items-center justify-center gap-2">
                            <span>Check Status</span>
                            <i class="fa-solid fa-arrow-right text-xs"></i>
                        </button>
                    </form>

                    <!-- Tracker Output Box -->
                    <div id="trackerOutput" class="mt-6 text-left hidden"></div>
                </div>
            </div>
        </section>

    </main>

    <!-- Footer -->
    <footer class="bg-brand-900 text-brand-100 border-t border-brand-800 py-10 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto text-center space-y-4">
            <p class="text-sm font-medium">National Health & Relief Grant Portal UI</p>
            <p class="text-xs text-brand-100/70 max-w-xl mx-auto">
                Designed for testing multi-step validation workflows, status tracking utilities, and client-side form controls.
            </p>
            <p class="text-xs text-brand-100/50">&copy; 2026 Interactive Portal Demo. All rights reserved.</p>
        </div>
    </footer>

    <!-- MULTI-STEP APPLICATION MODAL -->
    <div id="appModal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 hidden flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden my-8 relative animate-fadeIn" onclick="event.stopPropagation()">
            
            <!-- Modal Header -->
            <div class="bg-brand-900 text-white p-6 flex justify-between items-center">
                <div>
                    <h3 class="text-lg font-bold">Grant Application Form</h3>
                    <p class="text-xs text-brand-100 mt-0.5">Complete all required steps to submit your application</p>
                </div>
                <button onclick="closeModal()" class="text-brand-100 hover:text-white text-2xl font-bold p-1 leading-none">&times;</button>
            </div>

            <!-- Progress Bar -->
            <div class="bg-slate-100 px-6 py-3 border-b border-slate-200 flex justify-between items-center text-xs font-medium text-slate-600">
                <div id="stepIndicator1" class="text-brand-700 font-bold flex items-center gap-1.5">
                    <span class="w-5 h-5 rounded-full bg-brand-700 text-white flex items-center justify-center text-[10px]">1</span> Personal
                </div>
                <div class="h-0.5 w-8 bg-slate-300"></div>
                <div id="stepIndicator2" class="text-slate-400 flex items-center gap-1.5">
                    <span class="w-5 h-5 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center text-[10px]">2</span> Category
                </div>
                <div class="h-0.5 w-8 bg-slate-300"></div>
                <div id="stepIndicator3" class="text-slate-400 flex items-center gap-1.5">
                    <span class="w-5 h-5 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center text-[10px]">3</span> Finalize
                </div>
            </div>

            <!-- Form Body -->
         <form id="grantMultiStepForm" onsubmit="handleFormSubmit(event)" class="p-6">

    <!-- STEP 1: Personal Details -->
    <div id="formStep1" class="space-y-4">
        <h4 class="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">Step 1: Contact Information</h4>

        <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
            <input type="text" id="applicantName" required placeholder="e.g. Jane Doe" class="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600">
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                <input type="email" id="applicantEmail" required placeholder="name@example.com" class="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600">
            </div>
            <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                <input type="tel" id="applicantPhone" required placeholder="+234 800 000 0000" class="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600">
            </div>
        </div>

        <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">State / Region of Residence *</label>
            <select id="applicantState" required class="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 bg-white">
                <option value="">Select State</option>
                <option value="Abia">Abia</option>
                <option value="Adamawa">Adamawa</option>
                <option value="Akwa Ibom">Akwa Ibom</option>
                <option value="Anambra">Anambra</option>
                <option value="Bauchi">Bauchi</option>
                <option value="Bayelsa">Bayelsa</option>
                <option value="Benue">Benue</option>
                <option value="Borno">Borno</option>
                <option value="Cross River">Cross River</option>
                <option value="Delta">Delta</option>
                <option value="Ebonyi">Ebonyi</option>
                <option value="Edo">Edo</option>
                <option value="Ekiti">Ekiti</option>
                <option value="Enugu">Enugu</option>
                <option value="FCT - Abuja">FCT - Abuja</option>
                <option value="Gombe">Gombe</option>
                <option value="Imo">Imo</option>
                <option value="Jigawa">Jigawa</option>
                <option value="Kaduna">Kaduna</option>
                <option value="Kano">Kano</option>
                <option value="Katsina">Katsina</option>
                <option value="Kebbi">Kebbi</option>
                <option value="Kogi">Kogi</option>
                <option value="Kwara">Kwara</option>
                <option value="Lagos">Lagos</option>
                <option value="Nasarawa">Nasarawa</option>
                <option value="Niger">Niger</option>
                <option value="Ogun">Ogun</option>
                <option value="Ondo">Ondo</option>
                <option value="Osun">Osun</option>
                <option value="Oyo">Oyo</option>
                <option value="Plateau">Plateau</option>
                <option value="Rivers">Rivers</option>
                <option value="Sokoto">Sokoto</option>
                <option value="Taraba">Taraba</option>
                <option value="Yobe">Yobe</option>
                <option value="Zamfara">Zamfara</option>
            </select>
        </div>

        <!-- Bank Details Section -->
        <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Bank Name *</label>
            <select id="bankName" required class="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 bg-white">
                <option value="">Select Bank</option>
                <option>Access Bank</option>
                <option>First Bank</option>
                <option>GTBank</option>
                <option>Kuda Bank</option>
                <option>OPay</option>
                <option>Palmpay</option>
                <option>UBA</option>
                <option>Zenith Bank</option>
                <option value="other">Other</option>
            </select>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Account Number *</label>
                <input type="text" id="accountNumber" required maxlength="10" placeholder="e.g. 0123456789" class="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600">
            </div>
            <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Account Name *</label>
                <input type="text" id="accountName" required placeholder="e.g. Jane Doe" class="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600">
            </div>
        </div>

        <div class="pt-4 flex justify-end">
            <button type="button" onclick="goToFormStep(2)" class="bg-brand-800 hover:bg-brand-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors">
                Next: Category &rarr;
            </button>
        </div>
    </div>
</form>

                <!-- STEP 2: Category & Eligibility -->
                <div id="formStep2" class="space-y-4 hidden">
                    <h4 class="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">Step 2: Program Category</h4>

                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Application Stream *</label>
                        <select id="grantCategory" required class="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 bg-white">
                            <option value="">Select Stream</option>
                            <option>Household Health Grant</option>
                            <option>Healthcare Worker Support</option>
                            <option>Community Enterprise Emergency Fund</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Requested Support Amount (USD/Local Equiv.) *</label>
                        <select id="requestedAmount" required class="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 bg-white">
                            <option value="">Select Tier</option>
                            <option>Tier 1 - Standard Support ($250)</option>
                            <option>Tier 2 - Extended Support ($500)</option>
                            <option>Tier 3 - Enterprise Support ($1,000)</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Brief Statement of Need *</label>
                        <textarea id="statementOfNeed" required rows="3" placeholder="Briefly explain how the funds will be utilized..." class="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"></textarea>
                    </div>

                    <div class="pt-4 flex justify-between">
                        <button type="button" onclick="goToFormStep(1)" class="bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium px-5 py-2.5 rounded-lg text-sm">
                            &larr; Back
                        </button>
                        <button type="button" onclick="goToFormStep(3)" class="bg-brand-800 hover:bg-brand-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors">
                            Next: Confirmation &rarr;
                        </button>
                    </div>
                </div>

                <!-- STEP 3: Declaration & Submission -->
                <div id="formStep3" class="space-y-4 hidden">
                    <h4 class="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">Step 3: Review & Terms</h4>

                    <div class="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs text-slate-600 space-y-2">
                        <p class="font-semibold text-slate-800">Application Terms & Acknowledgements</p>
                        <ul class="list-disc pl-4 space-y-1">
                            <li>All provided information is accurate to the best of your knowledge.</li>
                            <li>Multiple submissions under the same identity are subject to automatic consolidation.</li>
                            <li>This system processes testing data for interactive application workflow evaluation.</li>
                        </ul>
                    </div>

                    <div class="flex items-start gap-2 pt-2">
                        <input type="checkbox" id="termsCheck" required class="mt-1 accent-brand-700 h-4 w-4 rounded">
                        <label for="termsCheck" class="text-xs text-slate-700">I confirm that all details provided above are true and accurate.</label>
                    </div>

                    <div class="pt-4 flex justify-between">
                        <button type="button" onclick="goToFormStep(2)" class="bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium px-5 py-2.5 rounded-lg text-sm">
                            &larr; Back
                        </button>
                        <button type="submit" class="bg-gold-500 hover:bg-gold-400 text-brand-900 font-bold px-7 py-2.5 rounded-lg text-sm shadow transition-all">
                            Submit Application
                        </button>
                    </div>
                </div>

            </form>

            <!-- Success Summary Box -->
            <div id="submissionSuccess" class="p-6 text-center space-y-4 hidden">
                <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
                    <i class="fa-solid fa-circle-check"></i>
                </div>
                <div>
                    <h3 class="text-xl font-bold text-slate-900">Application Submitted!</h3>
                    <p class="text-xs text-slate-500 mt-1">Your grant request has been registered in the system memory.</p>
                </div>

                <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left space-y-2 text-xs">
                    <div class="flex justify-between border-b pb-2">
                        <span class="text-slate-500">Reference Code:</span>
                        <span id="resRefCode" class="font-mono font-bold text-brand-800 text-sm"></span>
                    </div>
                    <div class="flex justify-between border-b pb-2">
                        <span class="text-slate-500">Applicant:</span>
                        <span id="resName" class="font-medium text-slate-800"></span>
                    </div>
                    <div class="flex justify-between border-b pb-2">
                        <span class="text-slate-500">Category:</span>
                        <span id="resCategory" class="font-medium text-slate-800"></span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-slate-500">Status:</span>
                        <span class="font-semibold text-amber-600">Under Review</span>
                    </div>
                </div>

                <p class="text-xs text-slate-500">Use your Reference Code above in the Status Tracker to monitor updates.</p>

                <button onclick="closeModal()" class="w-full bg-brand-900 hover:bg-brand-800 text-white font-medium py-2.5 rounded-lg text-sm transition-colors">
                    Done
                </button>
            </div>

        </div>
    </div>

    <!-- Toast Notification -->
    <div id="toast" class="fixed bottom-5 right-5 bg-slate-900 text-white text-xs px-4 py-3 rounded-lg shadow-xl hidden flex items-center gap-2 z-50">
        <i class="fa-solid fa-bell text-gold-400"></i>
        <span id="toastMsg">Action completed successfully</span>
    </div>

    <!-- Interactive Logic Script -->
    <script>
        // Modal State Controls
        function openModal() {
            document.getElementById('appModal').classList.remove('hidden');
            resetFormState();
        }

        function closeModal() {
            document.getElementById('appModal').classList.add('hidden');
        }

        document.getElementById('appModal').addEventListener('click', closeModal);

        function resetFormState() {
            document.getElementById('grantMultiStepForm').reset();
            document.getElementById('grantMultiStepForm').classList.remove('hidden');
            document.getElementById('submissionSuccess').classList.add('hidden');
            goToFormStep(1);
        }

        // Multi-Step Navigation
        function goToFormStep(step) {
            // Validate step 1 fields before proceeding to step 2
            if (step === 2) {
                const name = document.getElementById('applicantName').value;
                const email = document.getElementById('applicantEmail').value;
                const phone = document.getElementById('applicantPhone').value;
                const state = document.getElementById('applicantState').value;

                if (!name || !email || !phone || !state) {
                    showToast('Please complete all fields in Step 1');
                    return;
                }
            }

            // Validate step 2 fields before proceeding to step 3
            if (step === 3) {
                const category = document.getElementById('grantCategory').value;
                const amount = document.getElementById('requestedAmount').value;
                const statement = document.getElementById('statementOfNeed').value;

                if (!category || !amount || !statement) {
                    showToast('Please complete all fields in Step 2');
                    return;
                }
            }

            // Toggle visibility
            document.getElementById('formStep1').classList.toggle('hidden', step !== 1);
            document.getElementById('formStep2').classList.toggle('hidden', step !== 2);
            document.getElementById('formStep3').classList.toggle('hidden', step !== 3);

            // Update Progress UI Indicators
            const s1 = document.getElementById('stepIndicator1');
            const s2 = document.getElementById('stepIndicator2');
            const s3 = document.getElementById('stepIndicator3');

            s1.className = step >= 1 ? 'text-brand-700 font-bold flex items-center gap-1.5' : 'text-slate-400 flex items-center gap-1.5';
            s2.className = step >= 2 ? 'text-brand-700 font-bold flex items-center gap-1.5' : 'text-slate-400 flex items-center gap-1.5';
            s3.className = step >= 3 ? 'text-brand-700 font-bold flex items-center gap-1.5' : 'text-slate-400 flex items-center gap-1.5';
        }

        // Form Submission Logic
        function handleFormSubmit(e) {
            e.preventDefault();

            const name = document.getElementById('applicantName').value;
            const category = document.getElementById('grantCategory').value;
            const refCode = 'NRG-' + Math.floor(10000 + Math.random() * 90000);

            const record = {
                refCode: refCode,
                name: name,
                category: category,
                status: 'Under Review',
                date: new Date().toLocaleDateString()
            };

            // Store in LocalStorage for lookup simulation
            let submissions = JSON.parse(localStorage.getItem('grantSubmissions') || '[]');
            submissions.push(record);
            localStorage.setItem('grantSubmissions', JSON.stringify(submissions));

            // Populate Success UI
            document.getElementById('resRefCode').innerText = refCode;
            document.getElementById('resName').innerText = name;
            document.getElementById('resCategory').innerText = category;

            document.getElementById('grantMultiStepForm').classList.add('hidden');
            document.getElementById('submissionSuccess').classList.remove('hidden');

            showToast('Application registered successfully!');
        }

        // Status Tracker Lookup System
        function trackApplication(e) {
            e.preventDefault();
            const inputCode = document.getElementById('trackerInput').value.trim().toUpperCase();
            const output = document.getElementById('trackerOutput');
            output.classList.remove('hidden');

            // Default seed data demo
            const defaultDemo = {
                'NRG-84920': { name: 'Sample Candidate', category: 'Household Health Grant', status: 'Approved', note: 'Funding approval complete. Verification email sent.' },
                'NRG-12345': { name: 'Demo Applicant', category: 'Healthcare Worker Support', status: 'Pending Documents', note: 'Additional proof of residence requested.' }
            };

            // LocalStorage lookup
            const submissions = JSON.parse(localStorage.getItem('grantSubmissions') || '[]');
            const localFound = submissions.find(s => s.refCode.toUpperCase() === inputCode);

            if (localFound) {
                output.innerHTML = `
                    <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-xs space-y-1">
                        <div class="font-bold text-emerald-900 text-sm flex justify-between">
                            <span>Status: ${localFound.status}</span>
                            <span class="font-mono text-xs text-slate-500">${localFound.refCode}</span>
                        </div>
                        <p class="text-slate-700"><strong>Applicant:</strong> ${localFound.name}</p>
                        <p class="text-slate-700"><strong>Category:</strong> ${localFound.category}</p>
                        <p class="text-slate-500 text-[11px] pt-1">Application recorded on ${localFound.date}. Review in progress.</p>
                    </div>
                `;
            } else if (defaultDemo[inputCode]) {
                const demo = defaultDemo[inputCode];
                output.innerHTML = `
                    <div class="p-4 bg-blue-50 border border-blue-200 rounded-lg text-xs space-y-1">
                        <div class="font-bold text-blue-900 text-sm flex justify-between">
                            <span>Status: ${demo.status}</span>
                            <span class="font-mono text-xs text-slate-500">${inputCode}</span>
                        </div>
                        <p class="text-slate-700"><strong>Applicant:</strong> ${demo.name}</p>
                        <p class="text-slate-700"><strong>Category:</strong> ${demo.category}</p>
                        <p class="text-slate-600 pt-1">${demo.note}</p>
                    </div>
                `;
            } else {
                output.innerHTML = `
                    <div class="p-4 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800">
                        <i class="fa-solid fa-circle-xmark mr-1"></i> Reference code <strong>${inputCode}</strong> not found. Please check your code or submit a new application.
                    </div>
                `;
            }
        }

        // Quiz Logic
        function nextQuizStep(step) {
            document.getElementById('quizStep1').classList.toggle('hidden', step !== 1);
            document.getElementById('quizStep2').classList.toggle('hidden', step !== 2);
            document.getElementById('quizStep3').classList.toggle('hidden', step !== 3);
        }

        function evaluateQuiz() {
            const q2 = document.querySelector('input[name="q2"]:checked')?.value;
            const q3 = document.querySelector('input[name="q3"]:checked')?.value;

            document.getElementById('quizStep3').classList.add('hidden');
            document.getElementById('quizResult').classList.remove('hidden');

            if (q2 === 'yes' && q3 === 'no') {
                document.getElementById('eligibleResult').classList.remove('hidden');
            } else {
                document.getElementById('ineligibleResult').classList.remove('hidden');
            }
        }

        function resetQuiz() {
            document.getElementById('quizResult').classList.add('hidden');
            document.getElementById('eligibleResult').classList.add('hidden');
            document.getElementById('ineligibleResult').classList.add('hidden');
            nextQuizStep(1);
        }

        // Toast Helper
        function showToast(message) {
            const toast = document.getElementById('toast');
            document.getElementById('toastMsg').innerText = message;
            toast.classList.remove('hidden');
            setTimeout(() => toast.classList.add('hidden'), 3000);
        }
    </script>
</body>
</html>
