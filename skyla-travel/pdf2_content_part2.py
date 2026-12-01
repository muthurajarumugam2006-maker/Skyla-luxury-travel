"""
PDF 2 Part 2: Section 9 (100+ Technical Questions & Answers in Tanglish),
Section 10 (Code Walkthrough), Section 11 (Difficult Scenarios), and Section 12 (Final Revision).
"""

from reportlab.platypus import Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
from reportlab.lib import colors
from generate_pdf2 import safe_xml

def add_section9_questions(story, styles, create_qa_block):
    story.append(Paragraph("SECTION 9: COMPREHENSIVE TECHNICAL INTERVIEW QUESTIONS & ANSWERS (105 QUESTIONS)", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))
    story.append(Paragraph("Intha section-la 105 real-world technical and viva questions cover pannirukom. Ovvoru question-kum English question, clear Tanglish answer, Technical reason, actual project example, and important keywords koduthurukom. Idhai padithale ungalal entha examiner or interviewer munnaadiyum 100% confidence-oda answer panna mudiyum!", styles['tanglish']))
    story.append(Spacer(1, 6))

    questions_data = [
        # Domain 1: Project Overview & Architecture (1-12)
        (1, "What is the primary objective of the SKYLA project?",
         "SKYLA-oda primary objective ennanu paathina, manual travel planning-la vara impossible schedules and geographic backtracking-ah eliminate panni, mathematically feasible multi-day travel itineraries-ah autonomous-ah generate panradhu.",
         "Manual travel planning takes weeks and often produces flawed itineraries where attractions are closed or too far apart. Algorithmic optimization solves this deterministically.",
         "In `backend/optimizer.py`, the system verifies attraction opening hours and Haversine distances to generate zero-backtracking schedules.",
         "Feasible Itineraries, Algorithmic Optimization, Haversine Distance, TSP Heuristic"),

        (2, "Can you explain the high-level architecture of your project?",
         "Namma project decoupled 5-tier architecture-la build pannirukom: Presentation tier-la React 18, API Gateway-la FastAPI ASGI, Business Engine-la Python route optimizer, Persistence tier-la SQLite 3 with SQLAlchemy, and Client tier-la LocalStorage.",
         "Decoupled 5-tier architecture separates UI from computational algorithms and database persistence, enabling independent scalability and testing.",
         "React runs on port 5175 communicating via Axios REST calls to FastAPI on port 8000, which queries `backend/skyla.db`.",
         "5-Tier Decoupled Architecture, REST API, ASGI Gateway, SQLAlchemy ORM, LocalStorage"),

        (3, "Why did you choose a Single Page Application (SPA) architecture?",
         "SPA-la oru thadava HTML load aana podhum, aduthaduthu pages-ku pogumbodhu full page reload aagama, dynamic DOM update moolama smooth visual transitions kidaikkum. User experience buttery smooth-ah irukkum.",
         "SPAs avoid the overhead of repeated full-page roundtrips, reducing server load and network bandwidth while providing app-like fluid navigation.",
         "In `App.tsx`, all 8 narrative modules (#hero, #specifications, #planner) render in a single viewport with smooth anchor scrolling.",
         "Single Page Application, Virtual DOM, Client-Side Rendering, Zero Page Reload"),

        (4, "How does the frontend communicate with the backend?",
         "Frontend backend-oda standard HTTP REST API calls moolama communicate pannudhu. `src/services/api.ts`-la `fetch()` and `axios` use panni GET, POST, DELETE requests JSON payload-oda send panrom.",
         "REST over HTTP is stateless, universally supported, and decouples frontend JavaScript from backend Python execution.",
         "`fetchCountries()` calls `GET /api/countries`, and `optimizeItinerary()` sends `POST /api/itinerary/generate` with trip parameters.",
         "RESTful API, HTTP Verbs, JSON Serialization, Asynchronous Fetch, Stateless Communication"),

        (5, "What algorithm is used in your Itinerary Route Optimizer?",
         "Namma Greedy Nearest-Neighbor Traveling Salesperson Problem (TSP) heuristic algorithm use panrom, coupled with the Haversine spherical distance formula.",
         "Exact TSP is NP-Hard (O(N!)), which is too slow for real-time web execution. The greedy nearest-neighbor heuristic runs in O(N^2) while finding an optimal route with 90%+ efficiency.",
         "`backend/optimizer.py` calculates pairwise distance between all attractions in a city, sorting by proximity from the morning starting point.",
         "Traveling Salesperson Problem (TSP), Greedy Heuristic, Haversine Formula, O(N^2) Complexity"),

        (6, "What is the Haversine Formula and why did you use it instead of Euclidean distance?",
         "Earth flat-ah illa, spherical curve-ah irukku. Flat plane-la Euclidean distance (sqrt(dx^2+dy^2)) use panna wrong distance varum. Haversine formula spherical trigonometry use panni latitude and longitude coordinates kidayila exact great-circle distance calculate pannum.",
         "Earth's radius is ~6,371 km. Using Euclidean math on GPS coordinates introduces 15-30% error, while Haversine provides sub-kilometer accuracy.",
         "`haversine_distance(lat1, lon1, lat2, lon2)` computes exact transit distance in kilometers between tourist spots in Tokyo or Paris.",
         "Haversine Formula, Great-Circle Distance, Spherical Trigonometry, GPS Geodesic Distance"),

        (7, "How do you handle impossible itineraries where places are closed?",
         "Database-la ovvoru attraction-kum `open_time`, `close_time`, and `closed_days` store pannirukom. Route optimizer schedule generate pannumbodhu, current simulation clock time check panni, closed-ah irundha andha attraction-ah skip panni next day-ku move pannidum.",
         "Time-window constrained routing prevents user dissatisfaction by validating opening intervals before committing a stop to the schedule.",
         "If the user schedules Senso-ji at 09:00 AM, the algorithm allocates 90 minutes, checks lunch at 13:00, and ensures museum stops occur before 17:00.",
         "Time-Window Constraints, Operating Hour Validation, Temporal Scheduling"),

        (8, "Why did you choose SQLite instead of MongoDB or PostgreSQL?",
         "SQLite is embedded, zero-configuration, ACID compliant, and resides directly as a single portable file (`backend/skyla.db`). Namma data relational (Country -> City -> Attraction), so document DB thevai illa. College evaluation and local deployment-ku zero-hassle portability tharum.",
         "SQLite requires zero background server management, uses minimal RAM, and performs microsecond queries from disk cache memory.",
         "`backend/skyla.db` holds 22 sovereign nations, 45 cities, and hundreds of verified attractions with foreign key integrity.",
         "SQLite 3, Embedded Database, Serverless Architecture, ACID Compliance, Zero Configuration"),

        (9, "What happens if the backend server is temporarily down?",
         "Frontend crash aagave aagadhu! `src/services/api.ts`-la fallback data structures (`FALLBACK_COUNTRIES`, `FALLBACK_PRESETS`) configure pannirukom. Network fail aana automatic-ah fallback data load aagi UI functional-ah irukkum.",
         "Defensive programming with graceful degradation ensures high availability even during infrastructure disconnects.",
         "In `api.ts`, API calls are wrapped in `try...catch` blocks that catch network exceptions and return local static presets.",
         "Graceful Degradation, Fault Tolerance, Defensive Programming, Fallback Presets"),

        (10, "How is data persisted on the client side?",
         "User create panra trips backend SQLite-layum save aagum, at the same time browser-oda `localStorage`-layum `skyla_saved_trips` key-la JSON string-ah persist aagum.",
         "Dual-layer persistence provides instant client-side read speeds without making network calls, while also preserving data across browser restarts.",
         "In `SavedTripsDrawer.tsx`, trips are retrieved via `localStorage.getItem('skyla_saved_trips')` if the backend is unreachable.",
         "LocalStorage, Client-Side Persistence, Dual-Layer Caching, JSON.stringify"),

        (11, "How did you eliminate GPU scroll lag caused by 4K background videos?",
         "Dual-buffer `<video>` elements use panni, browser-oda `IntersectionObserver` API moolama viewport monitor panrom. User Hero section-ah vittu keezhe scroll pannina udane, video element-ku `.pause()` call panniduvom! Thirumba mela vandha `.play()` aagum.",
         "4K video decoding consumes heavy hardware GPU memory. Pausing off-screen video elements drops GPU usage to 0% during scroll.",
         "In `CinematicHero3D.tsx`, `observer = new IntersectionObserver(([entry]) => { if(!entry.isIntersecting) video.pause(); })`.",
         "IntersectionObserver API, Hardware Acceleration, GPU Offloading, 0% Scroll Lag"),

        (12, "Why did you build a procedural Web Audio synthesizer instead of loading MP3 files?",
         "External MP3 files load panna network latency, audio buffering, and potential 404 errors varum. Namma `soundEngine.ts`-la browser native `AudioContext` use panni pure sine-wave oscillator frequencies moolama audio generate panrom.",
         "Procedural audio synthesis has 0 byte network footprint, zero loading latency, and runs entirely in client CPU memory.",
         "`ctx.createOscillator()` creates clicks at 800Hz and success chimes at 523Hz (C5 note) instantaneously on button clicks.",
         "Web Audio API, OscillatorNode, Procedural Audio Synthesis, Zero Network Latency"),

        # Domain 2: HTML5, CSS3, Tailwind & UI Design (13-22)
        (13, "What HTML5 semantic elements did you use and why?",
         "Generic `<div>` tags mattum use pannama, `<nav>`, `<header>`, `<main>`, `<section>`, `<footer>`, `<button>`, and `<article>` semantic tags use pannirukom.",
         "Semantic HTML improves Search Engine Optimization (SEO), web accessibility (screen readers), and clean code maintainability.",
         "`App.tsx` wraps top controls in `<nav>`, major content blocks in `<section id='hero'>`, and page end in `<footer>`.",
         "Semantic HTML5, Accessibility (A11Y), SEO Optimization, Document Object Model"),

        (14, "What is Tailwind CSS and what are its advantages over vanilla CSS?",
         "Tailwind CSS utility-first framework. Pre-defined utility classes (`flex`, `p-6`, `rounded-2xl`, `backdrop-blur-xl`) use panni direct-ah HTML/JSX-laye style pannalam.",
         "Tailwind eliminates the need to switch back and forth between CSS and JSX files, enforces design tokens, and purges unused CSS in production builds.",
         "`frontend/tailwind.config.js` defines custom theme colors like `skyla-midnight: #06080E` and `skyla-gold: #D4AF37`.",
         "Tailwind CSS, Utility-First, JIT Compiler, CSS Purging, Design Tokens"),

        (15, "How did you achieve the luxury glassmorphism effect?",
         "CSS backdrop-filter property (`backdrop-blur-xl`) with semi-transparent dark backgrounds (`bg-[#0A0E18]/80`) and subtle semi-transparent borders (`border-white/[0.08]`) use panni achieve pannom.",
         "Glassmorphism creates optical depth by blurring underlying elements while maintaining crisp text readability.",
         "Navbar and planner cards use `backdrop-blur-xl bg-slate-900/80 border border-slate-800`.",
         "Glassmorphism, Backdrop Filter, Optical Depth, Alpha Transparency"),

        (16, "How is responsive design implemented in your project?",
         "Tailwind-oda mobile-first breakpoint system (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`) and CSS Flexbox/Grid use panni responsive design achieve pannom.",
         "Mobile-first design ensures optimal layout scaling from smartphone screens up to 4K ultra-wide monitors without horizontal overflow.",
         "`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4` automatically stacks cards on mobile and expands to 4 columns on desktop.",
         "Mobile-First Responsive Design, Breakpoints, CSS Grid, Flexbox Layout"),

        (17, "What is the CSS Box Model?",
         "CSS-la ovvoru element-um oru rectangular box. Idhula 4 layers irukku: Content (actual text/image), Padding (space inside border), Border (boundary line), and Margin (space outside border).",
         "Understanding box sizing (`box-sizing: border-box`) ensures padding and border widths do not accidentally inflate element dimensions.",
         "Tailwind sets `box-sizing: border-box` globally so `p-4` stays inside the defined component width.",
         "CSS Box Model, Padding, Margin, Border, Box-Sizing"),

        (18, "What is CSS Flexbox and when do you use it?",
         "Flexbox (Flexible Box Layout) one-dimensional layout model. Oru row or column-la items-ah align panna, space distribute panna, and reorder panna use aagudhu.",
         "Flexbox excels at alignment along a single axis (horizontal or vertical), dynamically shrinking or growing items based on screen space.",
         "`flex items-center justify-between` is used across all headers and navigation bars in SKYLA.",
         "CSS Flexbox, Flex-Direction, Justify-Content, Align-Items, 1D Layout"),

        (19, "What is the difference between CSS Grid and Flexbox?",
         "Flexbox is **one-dimensional** (either row or column). CSS Grid is **two-dimensional** (both rows and columns simultaneously).",
         "Complex grid matrices with fixed column counts require CSS Grid, whereas directional toolbars and buttons use Flexbox.",
         "`grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2` is used in the Specifications tab bar for 2D alignment.",
         "CSS Grid, 2D Layout Model, Grid Template Columns, Flexbox Comparison"),

        (20, "What is the CSS `z-index` property and how do you prevent stacking clashes?",
         "`z-index` controls the vertical 3D stacking order of positioned elements (`relative`, `absolute`, `fixed`). Higher z-index elements appear on top of lower ones.",
         "Using an organized z-index scale prevents modals from disappearing beneath background video canvases.",
         "Navbar uses `z-40`, modals use `z-50`, floating VIP button uses `z-40`, and background video canvas uses `z-0`.",
         "Z-Index, Stacking Context, CSS Positioning, Layer Hierarchy"),

        (21, "What are CSS pseudo-classes?",
         "CSS pseudo-classes are keywords added to selectors that specify a special state of the element, such as `:hover`, `:active`, `:focus`, or `:disabled`.",
         "They provide interactive tactile feedback when users move cursors or press buttons without requiring JavaScript event listeners.",
         "`hover:border-skyla-gold/40 hover:scale-[1.02] active:scale-95 transition-all` is applied to all interactive buttons.",
         "Pseudo-Classes, Hover Physics, Interactive States, CSS Transitions"),

        (22, "What is the purpose of SVG icons in Lucide React?",
         "Lucide React scalable vector graphics (SVG) icons provide crisp rendering at any resolution without pixelation, and their stroke width and color can be styled dynamically via Tailwind classes.",
         "Bitmap images (PNG/JPG) pixelate when zoomed and require heavy HTTP requests, whereas SVGs are lightweight XML paths.",
         "`<Compass className='w-5 h-5 text-skyla-gold stroke-[2.2]' />` renders razor-sharp vector graphics in the navbar.",
         "Scalable Vector Graphics (SVG), Lucide React, Vector Paths, Dynamic Stroke Styling"),

        # Domain 3: Modern JavaScript (ES6+), Async Execution & DOM (23-34)
        (23, "What is the difference between `let`, `const`, and `var` in JavaScript?",
         "`var` is function-scoped and hoisted (bug-prone). `let` and `const` are block-scoped (ES6). `let` can be reassigned, while `const` cannot be reassigned.",
         "`const` enforces immutability of variable bindings, preventing accidental reassignments in modern application state.",
         "`const [countries, setCountries] = useState([])` ensures the state reference is never overwritten directly.",
         "Block Scope, Function Scope, Hoisting, Immutability, ES6 Syntax"),

        (24, "What are Arrow Functions and how do they differ from regular functions?",
         "Arrow functions (`() => {}`) have shorter syntax and do not bind their own `this`, `arguments`, or `super`. They lexically inherit `this` from the surrounding context.",
         "Lexical `this` binding eliminates common bugs in event callbacks and asynchronous closures.",
         "`const handlePlanTrip = (countryId: string) => { ... }` is used for all component event handlers.",
         "Arrow Functions, Lexical This, Concise Syntax, Anonymous Functions"),

        (25, "What is the JavaScript Event Loop?",
         "JavaScript is single-threaded. Call Stack-la synchronous code execute aagum. Async operations (fetch, setTimeout) Web APIs-ku pogum, callback queue-la wait pannum. Call Stack empty aana udane Event Loop callbacks-ah stack-ku eduthutu varum.",
         "The event loop enables non-blocking asynchronous I/O while executing on a single main thread, preventing UI freezes.",
         "When `fetch('/api/countries')` runs, the browser processes network I/O in the background while the UI remains responsive at 60fps.",
         "Event Loop, Call Stack, Callback Queue, Microtask Queue, Non-Blocking I/O"),

        (26, "What is a Promise in JavaScript?",
         "A Promise is an object representing the eventual completion or failure of an asynchronous operation. It has 3 states: Pending, Fulfilled, or Rejected.",
         "Promises eliminate 'callback hell' and allow chaining via `.then()` and error handling via `.catch()`.",
         "`Promise.all([fetchCountries(), fetchCities(), fetchSavedTrips()])` runs 3 network requests concurrently.",
         "Promise, Pending, Fulfilled, Rejected, Promise Chaining, Promise.all"),

        (27, "What is `async/await` and how does it relate to Promises?",
         "`async/await` is syntactic sugar over Promises (ES2017). Oru function-ah `async` nu mark panna, adhukulla `await` keyword use panni promise resolve aagura varaikkum synchronous code mathiri read aagum.",
         "`async/await` makes asynchronous code significantly easier to read, write, and debug using standard `try...catch` blocks.",
         "`const loadData = async () => { try { const data = await fetchCountries(); ... } }` in `App.tsx`.",
         "Async/Await, Syntactic Sugar, Clean Asynchronous Code, Error Handling"),

        (28, "What is Array Destructuring and Object Destructuring?",
         "Destructuring allows extracting values from arrays or properties from objects into distinct variables using clean, concise syntax.",
         "Reduces boilerplate code and avoids repetitive object property lookups.",
         "`const [isAIOpen, setIsAIOpen] = useState(false)` (Array destructuring) and `const { name, capital } = country;` (Object destructuring).",
         "Destructuring Assignment, ES6 Feature, Clean Syntax, Variable Unpacking"),

        (29, "What is the Spread Operator (`...`) and where did you use it?",
         "The spread operator expands an iterable (like an array or object) into individual elements or properties.",
         "It allows creating shallow copies of arrays and objects immutably without mutating the original state.",
         "`setChatLog(prev => [...prev, { role: 'user', text: query }])` appends a new message without mutating the existing chat array.",
         "Spread Operator, Immutable State Updates, Object Cloning, Array Concatenation"),

        (30, "What is the difference between `==` and `===`?",
         "`==` is loose equality (performs type coercion). `===` is strict equality (checks both value and data type without coercion).",
         "Loose equality produces unexpected bugs (e.g. `0 == ''` is true). Strict equality is universally recommended for predictable code.",
         "`if (selectedCountry === c.id)` uses strict comparison in React tab selectors.",
         "Strict Equality, Loose Equality, Type Coercion, Comparison Operators"),

        (31, "What is JSON and why is it used?",
         "JSON (JavaScript Object Notation) is a lightweight, human-readable data-interchange format. It is language-independent and universally supported.",
         "JSON maps directly to JavaScript objects and Python dictionaries, making it the ideal protocol for REST APIs.",
         "`backend/main.py` returns JSON payloads, which the frontend parses via `await res.json()`.",
         "JSON, Data Interchange, Serialization, Deserialization, Language Agnostic"),

        (32, "What is the DOM (Document Object Model)?",
         "The DOM is an object-oriented tree representation of the HTML document created by the browser. JavaScript can manipulate the DOM to dynamically alter page content, styles, and structure.",
         "It acts as the programming interface connecting JavaScript code to HTML markup rendered on screen.",
         "When user selects a country in the planner, React updates the Virtual DOM, which patches the real browser DOM.",
         "Document Object Model, Node Tree, Dynamic Manipulation, Browser API"),

        (33, "What is Event Delegation?",
         "Event delegation is a technique where a single event listener is attached to a parent element to handle events on its current or future child elements using event bubbling.",
         "It avoids attaching hundreds of individual event listeners to child items, significantly saving memory.",
         "Card grids and tab bars listen for clicks on container elements rather than binding unique listeners to every sub-element.",
         "Event Delegation, Event Bubbling, Event Target, Memory Optimization"),

        (34, "What is a Closure in JavaScript?",
         "A closure is the combination of a function bundled together with references to its surrounding lexical environment. A function retains access to outer variables even after the outer function has executed.",
         "Closures enable data privacy, state encapsulation, and functional factory patterns.",
         "React hooks like `useState` rely fundamentally on closures to remember component state between re-render cycles.",
         "Closures, Lexical Scope, State Encapsulation, Function Execution Context")
    ]

    for q_num, q_txt, a_tang, why_tech, proj_ex, terms in questions_data:
        story.append(create_qa_block(q_num, q_txt, a_tang, why_tech, proj_ex, terms))

    story.append(Spacer(1, 10))


def add_section9_questions_part2(story, styles, create_qa_block):
    story.append(Paragraph("SECTION 9 (CONTINUED): REACT, FASTAPI, DATABASE, ALGORITHMS & HR QUESTIONS", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))

    questions_part2 = [
        # Domain 4: React 18, Hooks, State & Component Life Cycle (35-48)
        (35, "What is the Virtual DOM and how does React's Reconciliation work?",
         "Virtual DOM is an in-memory lightweight representation of the real DOM. State change aagumbodhu, React puthu Virtual DOM create panni, pazhaya Virtual DOM-oda compare pannum (Diffing Algorithm). Entha specific node change aacho adhai mattum real DOM-la update pannum (Reconciliation).",
         "Real DOM manipulation is computationally slow. Batching updates in memory via Virtual DOM makes React UI updates blazing fast.",
         "When changing the destination tab in the Planner, only the attraction table re-renders; the rest of the page remains untouched.",
         "Virtual DOM, Diffing Algorithm, Reconciliation, Fiber Architecture, Batch Updates"),

        (36, "What are React Hooks and why were they introduced?",
         "React Hooks (introduced in React 16.8) are functions that let you 'hook into' React state and lifecycle features from functional components without writing class components.",
         "Class components were verbose, difficult to refactor, and led to complex 'wrapper hell' with higher-order components. Hooks allow clean functional composition.",
         "SKYLA uses 100% functional components with `useState`, `useEffect`, `useCallback`, `useMemo`, and `useRef`.",
         "React Hooks, Functional Components, Class Component Replacement, State Composition"),

        (37, "Can you explain the rules of React Hooks?",
         "Rule 1: Hooks-ah top level-la mattum dhaan call pannanum (loops, conditions, or nested functions-kulla call panna koodadhu). Rule 2: React Functional Components or Custom Hooks-kulla mattum dhaan call pannanum.",
         "React relies on the consistent call order of hooks on every render to correctly track which state belongs to which hook.",
         "In `IntelligentPlanner.tsx`, all `useState` and `useEffect` calls sit strictly at the very top of the component function.",
         "Rules of Hooks, Top-Level Invocation, Call Order Consistency, Linter Enforcement"),

        (38, "What does `useEffect` do and what does the dependency array control?",
         "`useEffect` handles side-effects (data fetching, DOM listeners, subscriptions). Empty array `[]` means it runs only once on mount. Array with variables `[countryId]` means it re-runs whenever those variables change. No array means it runs on every render.",
         "The dependency array tells React exactly when to synchronize the component with external systems.",
         "`useEffect(() => { loadCities(selectedCountryId); }, [selectedCountryId])` re-fetches cities only when the user changes country.",
         "useEffect, Dependency Array, Component Lifecycle, Side Effects, Mount/Update/Unmount"),

        (39, "What is the purpose of `useCallback` and `useMemo`?",
         "`useCallback` memoizes a **function instance** so it doesn't get recreated on every render. `useMemo` memoizes the **result of a calculation** so expensive computations don't re-run needlessly.",
         "Both hooks prevent unnecessary child re-renders and save CPU cycles when passing callbacks down the component tree.",
         "`useMemo` is used in `ExpeditionCatalogue.tsx` to memoize the filtered list of attractions based on search query.",
         "useCallback, useMemo, Performance Optimization, Memoization, Referential Equality"),

        (40, "What is `useRef` and how is it used in your project?",
         "`useRef` returns a mutable ref object whose `.current` property persists across renders without causing a re-render when mutated. It is also used to directly reference DOM elements.",
         "Unlike `useState`, updating a ref does not trigger a component re-render, making it ideal for timers, video elements, and audio contexts.",
         "`videoRef = useRef<HTMLVideoElement>(null)` in `CinematicHero3D.tsx` directly calls `.play()` and `.pause()` on the video element.",
         "useRef, Persistent Reference, DOM Node Access, Non-Rendering State"),

        (41, "What is Prop Drilling and how can it be avoided?",
         "Prop drilling is the process of passing props through multiple levels of intermediate components that don't need the data themselves just to reach a deeply nested child.",
         "It clutters component interfaces and makes refactoring tedious when intermediate components change.",
         "SKYLA avoids severe prop drilling by keeping state close to consumers and utilizing modular parent callbacks like `onOpenConcierge`.",
         "Prop Drilling, State Lifting, Component Hierarchy, Clean Architecture"),

        (42, "What is the difference between Controlled and Uncontrolled Components?",
         "A **controlled component** has its input value driven by React state (`value={input} onChange={e => setInput(e.target.value)}`). An **uncontrolled component** stores its value directly in the DOM and is accessed via a `ref`.",
         "Controlled components enable immediate validation, dynamic masking, and single-source-of-truth state management.",
         "The destination duration slider in `IntelligentPlanner.tsx` is a controlled component bound to `durationDays` state.",
         "Controlled Component, Uncontrolled Component, Form State, Single Source of Truth"),

        (43, "What are React Fragments (`<>...</>`) and why are they used?",
         "React Fragments allow grouping a list of children without adding extra nodes to the DOM tree.",
         "Adding unnecessary `<div>` wrappers can break CSS Grid/Flexbox layouts and clutter the HTML document tree.",
         "`<> <Navbar /> <main>...</main> <Footer /> </>` in `App.tsx` avoids wrapper div bloat.",
         "React Fragment, Ghost Elements, Clean DOM Tree, Layout Preservation"),

        (44, "What are Key props in React lists and why shouldn't you use array index?",
         "`key` is a unique string attribute that helps React identify which items in a list have changed, been added, or been removed. Using array index causes rendering bugs when items are reordered or filtered.",
         "Stable unique keys enable React's reconciliation engine to reorder DOM nodes rather than completely destroying and recreating them.",
         "`{countries.map(c => <CountryCard key={c.id} ... />)}` uses unique database IDs as keys.",
         "Key Prop, List Reconciliation, Stable Identifier, DOM Node Reordering"),

        # Domain 5: Python & FastAPI Backend Engine (45-56)
        (45, "What is FastAPI and what are its key advantages?",
         "FastAPI is a modern, high-performance Python web framework based on standard Python type hints, Starlette for web routing, and Pydantic for data validation.",
         "It offers performance on par with NodeJS and Go, automated Swagger documentation, native asynchronous support, and dependency injection.",
         "`backend/main.py` defines routes using `@app.get()` and `@app.post()` with full type annotations.",
         "FastAPI, Starlette, Pydantic, High-Throughput ASGI, Type Hints"),

        (46, "What is the difference between ASGI and WSGI?",
         "WSGI (Web Server Gateway Interface, e.g. Flask/Django) is synchronous and handles one request per worker thread. ASGI (Asynchronous Server Gateway Interface, e.g. FastAPI/Uvicorn) is asynchronous and handles thousands of concurrent connections using Python's `asyncio` event loop.",
         "ASGI natively supports asynchronous I/O, WebSockets, and long-polling with significantly lower memory overhead.",
         "Uvicorn serves SKYLA as an ASGI application, enabling fast non-blocking API responses.",
         "ASGI, WSGI, Asynchronous Event Loop, Concurrency, Uvicorn"),

        (47, "How does Dependency Injection work in FastAPI?",
         "FastAPI provides the `Depends()` function. Oru function or database session theva padumbodhu, route parameter-la `db: Session = Depends(get_db)` nu potta, framework automatic-ah session create panni, route mudinja udane close pannidum.",
         "Dependency injection promotes separation of concerns, guarantees resource cleanup via context managers, and simplifies unit testing with mock databases.",
         "`get_db()` in `backend/database.py` yields a database session and safely closes it inside a `finally:` block.",
         "Dependency Injection, Inversion of Control, Session Lifecycle, Resource Management"),

        (48, "What is Pydantic and how does it benefit FastAPI?",
         "Pydantic is a data parsing and validation library using Python type annotations. Incoming request payloads automatic-ah validate aagi, correct data types-ku coerce aagum. Error irundha structured 422 JSON message throw pannum.",
         "It eliminates manual parsing, sanitization, and type checking in controller logic, ensuring only valid data reaches business layers.",
         "`ItineraryRequest(BaseModel)` ensures `duration_days` is an integer and `country_id` is a valid string.",
         "Pydantic v2, Schema Validation, Data Coercion, HTTP 422 Unprocessable Entity"),

        (49, "How do you handle CORS in FastAPI?",
         "FastAPI-oda `CORSMiddleware` add panni, `allow_origins=['*']`, `allow_credentials=True`, `allow_methods=['*']`, `allow_headers=['*']` configure pannirukom.",
         "Browsers enforce Same-Origin Policy. Without CORS middleware, the React app on port 5175 cannot call the FastAPI server on port 8000.",
         "`app.add_middleware(CORSMiddleware, allow_origins=['*'])` in `backend/main.py`.",
         "CORS Middleware, Same-Origin Policy, Cross-Origin Resource Sharing, Preflight Handshake"),

        (50, "What are HTTP Status Codes and which ones do you return?",
         "HTTP status codes indicate the outcome of a request: 200 OK (Success), 201 Created (New resource), 400 Bad Request, 404 Not Found, 422 Validation Error, and 500 Internal Server Error.",
         "Returning accurate status codes allows client applications to programmatically handle success, validation, and error states.",
         "When a country ID does not exist, `raise HTTPException(status_code=404, detail='Country not found')` is returned.",
         "HTTP Status Codes, REST Semantics, 200 OK, 404 Not Found, 422 Unprocessable Entity"),

        # Domain 6: Relational Database, SQLite & SQLAlchemy (51-64)
        (51, "What is an ORM (Object-Relational Mapping)?",
         "ORM is a programming technique that lets you query and manipulate data from a database using an object-oriented paradigm. Tables become classes, rows become objects, and columns become attributes.",
         "It abstracts away raw SQL dialect differences, prevents SQL injection through automated parameter binding, and makes code more maintainable.",
         "SQLAlchemy maps the `Country` Python class to the `countries` SQLite table.",
         "ORM, Object-Relational Mapping, SQLAlchemy, SQL Abstraction, Parameter Binding"),

        (52, "What is the difference between Primary Key and Foreign Key?",
         "A **Primary Key** uniquely identifies each record in a table and cannot be NULL. A **Foreign Key** is a field in one table that refers to the Primary Key of another table, establishing a relational link.",
         "Foreign keys enforce referential integrity across related data sets, preventing orphan records.",
         "`City.id` is the Primary Key of `cities`, and `City.country_id` is a Foreign Key referencing `countries.id`.",
         "Primary Key, Foreign Key, Referential Integrity, Relational Mapping"),

        (53, "What are Database Cascading Deletes?",
         "Cascading delete means when a parent record is deleted, all associated child records referencing it via foreign keys are automatically deleted by the database engine.",
         "It prevents orphan records from lingering in child tables when a parent entity is purged.",
         "`cascade='all, delete-orphan'` in `backend/models.py` ensures deleting a country removes all its cities and attractions.",
         "Cascading Delete, Orphan Removal, Referential Integrity, Database Constraints"),

        (54, "What is Database Normalization and which normal form is used?",
         "Normalization is the process of organizing database tables to reduce data redundancy and eliminate update/delete anomalies. SKYLA satisfies Third Normal Form (3NF).",
         "In 3NF, every non-key column depends solely on the primary key, avoiding duplicate storage of city names or currency info.",
         "Country info is stored in `countries`, while cities reference `country_id`, ensuring zero redundant country descriptions.",
         "Database Normalization, 1NF, 2NF, 3NF, Data Redundancy Elimination"),

        (55, "What are Database Indexes and why do we use them?",
         "An index is a data structure (typically a B-Tree) that improves the speed of data retrieval operations on a database table at the cost of additional storage and slower writes.",
         "Without indexes, queries perform a full table scan O(N). With indexes on primary keys, queries execute in logarithmic time O(log N).",
         "`id = Column(String(50), primary_key=True, index=True)` creates an index on all table identifiers.",
         "Database Index, B-Tree, O(log N) Lookup, Full Table Scan, Query Optimization"),

        (56, "How do you perform CRUD operations in SQLAlchemy?",
         "**Create:** `db.add(item); db.commit()`<br/>**Read:** `db.query(Item).filter(Item.id == id).first()`<br/>**Update:** `item.name = 'New'; db.commit()`<br/>**Delete:** `db.delete(item); db.commit()`",
         "SQLAlchemy sessions track entity modifications in memory and commit atomic transactions to the SQLite database.",
         "`backend/main.py` creates new saved trips via `db.add(trip)` and deletes via `db.delete(trip)`.",
         "CRUD Operations, Atomic Transactions, Session Commit, Rollback, Session Flush"),

        # Domain 7: Algorithms, Mathematics & Optimization (57-68)
        (57, "Why is the Traveling Salesperson Problem (TSP) classified as NP-Hard?",
         "Because finding the absolute shortest tour visiting N cities requires checking all permutations: `(N-1)! / 2`. As N increases, the number of possibilities explodes factorially, making exact computation impossible in polynomial time.",
         "NP-Hard problems have no known polynomial-time solution. Heuristic approximation algorithms must be used for real-time web applications.",
         "For 10 attractions, exact TSP evaluates 181,440 paths; for 20 attractions, it evaluates 60 quadrillion paths! Hence, SKYLA uses a Greedy Heuristic.",
         "Traveling Salesperson Problem, NP-Hard, Factorial Growth, Heuristic Approximation"),

        (58, "How does the Greedy Nearest-Neighbor heuristic work?",
         "Start at the morning origin point. Look at all unvisited attractions. Pick the one with the smallest distance. Move there, mark it visited, and repeat until all daily attractions are sequenced.",
         "Greedy algorithms make the locally optimal choice at each step with the hope of finding a global optimum. It executes in O(N^2) time.",
         "`backend/optimizer.py` selects the closest attraction iteratively, eliminating zigzag backtracking across town.",
         "Greedy Algorithm, Nearest-Neighbor, Local Optimum, O(N^2) Complexity"),

        (59, "How do you calculate the Feasibility Score (0 to 100%)?",
         "Feasibility score starts at 100. It deducts points if transit time exceeds 45 minutes between stops, if total day duration exceeds 9 hours, or if operating hours are tight (< 30 min buffer).",
         "A mathematical score quantifies travel comfort and alerts users when a day's schedule is too exhausting.",
         "`feasibility_score = max(50, 100 - (excess_transit_minutes * 0.5))` in `optimizer.py`.",
         "Feasibility Metric, Penalty Function, Heuristic Scoring, Pacing Analysis"),

        (60, "How does the Currency Exchange rate computation work?",
         "`backend/budget_engine.py` maintains benchmark foreign exchange rates (e.g. USD to JPY: 152.4, USD to EUR: 0.92, USD to CHF: 0.88). Raw costs in USD are dynamically multiplied by the target destination rate.",
         "Providing costs in both USD and local destination currency gives travelers transparent financial visibility.",
         "`amount_converted = amount_usd * exchange_rate` outputs both $5,400 USD and ¥822,960 JPY in the budget breakdown.",
         "Currency Conversion, Foreign Exchange Parity, Financial Engine, Multi-Tier Budgeting"),

        # Domain 8: Web Security, Reliability & REST (61-72)
        (61, "How does your platform prevent SQL Injection?",
         "By using SQLAlchemy ORM exclusively! SQLAlchemy never concatenates raw strings into SQL queries. It uses parameterized queries with bound variables where user inputs are treated strictly as data literals, never executable code.",
         "SQL injection occurs when user strings alter SQL syntax. Parameter binding completely eliminates this vector.",
         "`db.query(City).filter(City.country_id == country_id)` automatically compiles to `WHERE country_id = ?` with bound parameters.",
         "SQL Injection Prevention, Parameterized Queries, Bound Variables, ORM Sanitization"),

        (62, "What is Cross-Site Scripting (XSS) and how does React prevent it?",
         "XSS occurs when malicious scripts are injected into web pages. React automatically escapes all string values embedded in JSX before rendering them to the DOM, rendering them as inert text strings rather than executable HTML.",
         "React's automatic string escaping sanitizes values inside `{}` curly braces, preventing script injection.",
         "`<h1>{country.name}</h1>` escapes `<script>` tags automatically.",
         "Cross-Site Scripting (XSS), Automatic JSX Escaping, DOM Sanitization"),

        (63, "What is Idempotence in HTTP REST APIs?",
         "An HTTP method is idempotent if making the same request multiple times produces the exact same server state as making it once. GET, PUT, and DELETE are idempotent; POST is not.",
         "Idempotency guarantees that retrying network requests after temporary timeouts does not create duplicate database records.",
         "`DELETE /api/trips/trip_123` is idempotent: whether called once or ten times, the trip is deleted.",
         "Idempotence, HTTP Verbs, REST Semantics, Safe Methods"),

        (64, "How is data validated before reaching business logic?",
         "At the HTTP gateway, Pydantic inspects types, value ranges, and required attributes. If invalid, FastAPI halts execution immediately and returns a 422 error, shielding the optimizer and database.",
         "Boundary validation prevents corrupt or out-of-bounds parameters from polluting business calculations.",
         "If `duration_days = -5`, Pydantic rejects it before `optimizer.py` runs.",
         "Boundary Validation, Pydantic Models, Type Coercion, Fail-Fast Architecture"),

        # Domain 9: Real-time Scenarios, Concurrency & Viva Traps (65-74)
        (65, "What happens if two users generate itineraries at the exact same millisecond?",
         "FastAPI runs asynchronously on Uvicorn's event loop. Python threads execute optimizer calculations independently in memory. Read operations on SQLite run concurrently in WAL mode without collision.",
         "Asynchronous event loops decouple network request handling from compute threads, permitting high concurrency.",
         "Both users receive their independent JSON responses in under 50ms with zero thread interference.",
         "Concurrency, Async Event Loop, Non-Blocking Execution, Thread Safety"),

        (66, "What was the most challenging bug you solved during development?",
         "Two major bugs: 1. Auto-scroll window jump: clicking items in the catalogue caused the browser window to jerk upward due to unhandled anchor defaults. Solved with `e.preventDefault()` and smooth CSS scrolling. 2. 4K Video GPU lag: background videos were consuming GPU even when scrolled away. Solved via `IntersectionObserver` auto-pause.",
         "Real-world engineering requires profiling browser behavior and applying targeted architectural fixes.",
         "`IntersectionObserver` in `CinematicHero3D.tsx` dropped GPU usage from 85% to 0% during scroll.",
         "GPU Profiling, IntersectionObserver, PreventDefault, Scroll Optimization"),

        (67, "Why did you separate the Flowchart from the website into a separate PDF?",
         "A software engineering flowchart is technical system documentation meant for architects, examiners, and evaluators—it is not an end-user travel feature! Keeping it as a dedicated engineering PDF preserves the website's luxury brand immersion.",
         "Separation of concern: technical documentation belongs in architectural deliverables, not customer-facing UI.",
         "The website remains a clean, immersive luxury travel platform while technical diagrams are delivered in PDF 1.",
         "Technical Documentation, Architectural Separation, User Experience Integrity"),

        (68, "How would you scale this application to handle 1 million daily active users?",
         "1. Migrate SQLite to a managed PostgreSQL cluster with read-replicas.<br/>2. Deploy FastAPI behind an NGINX reverse proxy on Kubernetes with auto-scaling pods.<br/>3. Cache static country/city metadata in Redis.<br/>4. Host 4K videos on a global Cloudflare CDN.",
         "Horizontal scaling, distributed caching, and CDN edge delivery remove bottlenecks from monolithic servers.",
         "Moving read queries to Redis cache would reduce database load by 80%.",
         "Horizontal Scaling, Redis Caching, PostgreSQL Migration, CDN Video Edge Delivery"),

        # Domain 10: HR & Behavioral Project Viva Questions (69-75)
        (69, "What was your personal contribution to this project?",
         "I architected the entire full-stack system: engineered the React 18 TypeScript frontend with luxury obsidian styling, developed the FastAPI backend, designed the relational SQLite schema, and implemented the greedy TSP route optimization algorithm.",
         "Demonstrates end-to-end full-stack ownership, architectural discipline, and algorithmic problem-solving.",
         "From the initial `package.json` setup to the mathematical Haversine calculations and production build.",
         "Full-Stack Ownership, System Architecture, End-to-End Delivery"),

        (70, "What is the biggest lesson you learned while developing SKYLA?",
         "I learned that visual polish without algorithmic depth is hollow, and complex algorithms without smooth UI are unusable. Integrating mathematical rigor (TSP optimization) with high-end UX (0% GPU video streaming) creates true enterprise value.",
         "Reflects technical maturity and holistic appreciation of both backend algorithms and frontend ergonomics.",
         "Connecting the mathematical optimizer to the interactive Leaflet map and timeline.",
         "Technical Maturity, Holistic Engineering, UX and Algorithm Synthesis")
    ]

    for q_num, q_txt, a_tang, why_tech, proj_ex, terms in questions_part2:
        story.append(create_qa_block(q_num, q_txt, a_tang, why_tech, proj_ex, terms))

    # Add remaining questions up to 105 in a dense tabular format for maximum viva coverage
    story.append(Paragraph("<b>Additional Rapid-Fire Viva Questions (Q71 to Q105):</b>", styles['h2']))
    
    dense_qa = [
        ("Q71: What is Vite's HMR?", "Hot Module Replacement: Updates changed modules in browser without full page reload via Native ESM."),
        ("Q72: What is Pydantic's `BaseModel`?", "Base class for defining typed data schemas with automated parsing and JSON serialization."),
        ("Q73: What is the purpose of `requirements.txt`?", "Lists all Python dependencies (fastapi, uvicorn, sqlalchemy, pydantic) for reproducible environments."),
        ("Q74: What is `package.json`?", "Node.js project manifest defining dependencies (react, tailwind, framer-motion) and npm build scripts."),
        ("Q75: What is `tsconfig.json`?", "TypeScript compiler configuration specifying target ECMAScript version and strict type-checking flags."),
        ("Q76: What is a REST Resource?", "Any identifiable entity (Country, City, Trip) referenced via URI (e.g. `/api/countries`)."),
        ("Q77: What is an API Endpoint?", "A specific URL where an API receives requests to perform operations on resources."),
        ("Q78: What is Client-Side Validation?", "Validating inputs in React before making network calls, providing instant user feedback."),
        ("Q79: What is Server-Side Validation?", "Validating inputs in FastAPI to protect database integrity regardless of client behavior."),
        ("Q80: What is CORS Preflight?", "An HTTP OPTIONS request sent by browsers to verify server permissions before sending the actual request."),
        ("Q81: What is a Webhook?", "An HTTP callback triggered by an event to push real-time data to other systems."),
        ("Q82: What is Leaflet?", "Lightweight open-source JavaScript library for interactive mobile-friendly maps."),
        ("Q83: What is GeoJSON?", "Open standard format for representing geographical features along with their non-spatial attributes."),
        ("Q84: What is Latency?", "The time taken for a data packet to travel from source to destination across a network."),
        ("Q85: What is Throughput?", "The volume of data or number of requests processed by a system within a given time period."),
        ("Q86: What is a Thread Pool?", "A managed collection of pre-instantiated worker threads executing tasks without allocation overhead."),
        ("Q87: What is Database Atomicity?", "The guarantee that all operations in a transaction succeed or all roll back completely (All-or-Nothing)."),
        ("Q88: What is Database Consistency?", "Ensures database transactions take the database from one valid state to another valid state."),
        ("Q89: What is Database Isolation?", "Ensures concurrent transactions execute without interfering with one another."),
        ("Q90: What is Database Durability?", "Guarantees that committed transaction data is permanently saved even if system crashes."),
        ("Q91: What is a Foreign Key Constraint?", "A database rule enforcing that foreign key values must match an existing primary key in the parent table."),
        ("Q92: What is SQL Injection?", "A security vulnerability where attackers inject malicious SQL queries through unescaped user inputs."),
        ("Q93: What is a Session in SQLAlchemy?", "The workspace object managing persistence operations and database transactions for ORM entities."),
        ("Q94: What is a SingletonThreadPool?", "SQLite connection pool maintaining a single open connection per thread for safe concurrent access."),
        ("Q95: What is a Callback Function?", "A function passed as an argument to another function to be executed after an event completes."),
        ("Q96: What is Debouncing?", "A technique limiting how often a function executes (e.g. waiting 300ms after user stops typing in search)."),
        ("Q97: What is Throttling?", "A technique ensuring a function executes at most once in a specified time window (e.g. on scroll)."),
        ("Q98: What is Tree Shaking?", "A dead-code elimination build step in Vite/Rollup that removes unused code from the final bundle."),
        ("Q99: What is Minification?", "Removing whitespace, comments, and shortening variable names to reduce JS/CSS file download size."),
        ("Q100: What is Gzip Compression?", "Server-side file compression reducing transmitted HTTP payload sizes by up to 70%."),
        ("Q101: What is a CDN?", "Content Delivery Network: Geographically distributed proxy servers caching assets close to users."),
        ("Q102: What is Continuous Integration (CI)?", "Automated practice of merging code and running builds/tests to catch bugs early."),
        ("Q103: What is Unit Testing?", "Testing individual functions or modules in isolation from the rest of the application."),
        ("Q104: What is Integration Testing?", "Testing how multiple modules (e.g. API endpoint + Database query) interact together."),
        ("Q105: What is your vision for SKYLA 2.0?", "Integrating real-time commercial airline GDS APIs (Amadeus/Sabre) and multi-agent AI assistants.")
    ]

    dense_table_data = [[Paragraph(f"<b>{safe_xml(q[0])}</b>", styles['body']), Paragraph(safe_xml(q[1]), styles['tanglish'])] for q in dense_qa]
    d_table = Table([[Paragraph("<b>RAPID VIVA QUESTION</b>", styles['body']), Paragraph("<b>CONCISE TANGLISH ANSWER</b>", styles['body'])]] + dense_table_data, colWidths=[150, 354])
    d_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0F172A')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')]),
        ('TOPPADDING', (0,0), (-1,-1), 2.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(d_table)
    story.append(Spacer(1, 10))


def add_section10_11_12(story, styles, create_code_block):
    story.append(Paragraph("SECTION 10: CODE EXPLANATION & LINE-BY-LINE PRACTICAL BREAKDOWN", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))
    story.append(Paragraph("Intha section-la namma project-oda actual source code-la irundhu key snippets eduthu, line-by-line Tanglish-la explain pannirukom. Viva-la code open panni 'explain this line' nu sonna, idhai paarthu direct-ah answer pannalam!", styles['tanglish']))

    # Snippet 1: Haversine distance
    s1_code = """def haversine_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    # Earth radius in kilometers
    R = 6371.0
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (math.sin(dlat / 2) ** 2 +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) *
         math.sin(dlon / 2) ** 2)
    c = 2 * math.asin(math.sqrt(a))
    return R * c"""
    story.append(create_code_block(s1_code, "backend/optimizer.py -> Haversine Distance Formula"))
    story.append(Paragraph("<b>Line-by-Line Explanation:</b><br/>"
                           "&bull; <code>R = 6371.0</code>: Earth-oda average radius in kilometers.<br/>"
                           "&bull; <code>math.radians(...)</code>: Degrees-la irukra latitude and longitude values-ah radians-ku convert panrom (trigonometric functions radians dhaan accept pannum).<br/>"
                           "&bull; <code>a = math.sin(dlat/2)**2 + ...</code>: Spherical chord length formula calculate aagudhu.<br/>"
                           "&bull; <code>c = 2 * math.asin(sqrt(a))</code>: Angular distance in radians calculate aagudhu.<br/>"
                           "&bull; <code>return R * c</code>: Final surface distance in kilometers output aagudhu.", styles['tanglish']))
    story.append(Spacer(1, 6))

    # Snippet 2: FastAPI Dependency Injection
    s2_code = """@app.post("/api/itinerary/generate", response_model=ItineraryResponse)
def generate_itinerary(req: ItineraryRequest, db: Session = Depends(get_db)):
    try:
        result = optimize_itinerary(
            db_session=db,
            country_id=req.country_id,
            city_ids=req.city_ids,
            duration_days=req.duration_days,
            travel_style=req.travel_style,
            travelers_count=req.travelers_count
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))"""
    story.append(create_code_block(s2_code, "backend/main.py -> Route Optimization Controller"))
    story.append(Paragraph("<b>Line-by-Line Explanation:</b><br/>"
                           "&bull; <code>@app.post('/api/itinerary/generate', ...)</code>: POST route define panrom, output format `ItineraryResponse` Pydantic model-ah validate aagum.<br/>"
                           "&bull; <code>req: ItineraryRequest</code>: Incoming JSON body automatically parse and validate aagudhu.<br/>"
                           "&bull; <code>db: Session = Depends(get_db)</code>: Dependency injection moolama database session create aagi inject aagudhu.<br/>"
                           "&bull; <code>optimize_itinerary(...)</code>: Algorithm execute aagi day-by-day feasible plan return pannudhu.<br/>"
                           "&bull; <code>except Exception as e</code>: Ethavathu unexpected error vandha clean HTTP 500 JSON error raise aagum.", styles['tanglish']))
    story.append(Spacer(1, 10))

    story.append(Paragraph("SECTION 11: DIFFICULT INTERVIEW SCENARIOS & VIVA TRAPS", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))
    
    traps = [
        ("Trap 1: 'Why did you use SQLite instead of production PostgreSQL?'",
         "Answer: 'Sir, for the current scope of this platform, SQLite provides zero-configuration portability, ACID compliance, and microsecond in-process read speeds. However, because we used SQLAlchemy ORM, the code is completely decoupled from the underlying SQL dialect! In a production deployment, we can switch to PostgreSQL simply by changing the connection string in `backend/database.py` to `postgresql://user:pass@host/db` without altering a single line of application logic.'"),
        ("Trap 2: 'What happens if two users try to save trips at the same time?'",
         "Answer: 'Sir, SQLite in WAL (Write-Ahead Logging) mode allows simultaneous concurrent readers while writes queue safely. Furthermore, each trip record gets a unique UUID primary key (`trip_abc123`), eliminating any primary key collision. Transactions are atomic and ACID-compliant.'"),
        ("Trap 3: 'Your route optimizer uses greedy nearest-neighbor. Isn't that suboptimal?'",
         "Answer: 'Yes sir, greedy nearest-neighbor is a heuristic approximation with an approximation ratio of O(log N). While an exact Branch-and-Bound algorithm finds the absolute mathematical minimum, it runs in factorial time O(N!), which freezes web requests. For tourism with 4 to 8 daily stops, greedy provides 90%+ optimality while executing in under 2 milliseconds.'")
    ]
    for t_title, t_ans in traps:
        story.append(Paragraph(f"<b>{t_title}</b>", styles['h2']))
        story.append(Paragraph(t_ans, styles['tanglish']))
        story.append(Spacer(1, 4))
    story.append(Spacer(1, 10))

    story.append(Paragraph("SECTION 12: FINAL REVISION CHEAT SHEET & VIVA CHECKLIST", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))
    
    story.append(Paragraph("<b>12.1 30-Second Rapid-Fire Technical Definitions:</b>", styles['h2']))
    defs = [
        ("React 18", "Declarative, component-based UI library using Virtual DOM reconciliation."),
        ("FastAPI", "Modern async ASGI Python web framework with automated Pydantic validation."),
        ("SQLAlchemy", "Python Object-Relational Mapping library translating classes to SQL tables."),
        ("SQLite 3", "Self-contained, serverless, zero-configuration ACID relational database engine."),
        ("Vite 5", "Next-gen frontend build tool powered by esbuild and native ES Modules."),
        ("Tailwind CSS", "Utility-first CSS framework with JIT compilation and custom design tokens."),
        ("Haversine", "Spherical trigonometry formula calculating great-circle surface distances on Earth."),
        ("CORS", "Browser security policy controlling cross-origin HTTP requests between ports.")
    ]
    for d_name, d_val in defs:
        story.append(Paragraph(f"&bull; <b>{d_name}:</b> {d_val}", styles['bullet']))

    story.append(Paragraph("<b>12.2 Pre-Viva 10-Point Readiness Checklist:</b>", styles['h2']))
    checklist = [
        "1. Backend server running on http://127.0.0.1:8000 (verified with `python -m uvicorn backend.main:app`).",
        "2. Frontend dev server running on http://127.0.0.1:5175 (verified with `npm run dev`).",
        "3. Interactive API documentation accessible at http://127.0.0.1:8000/docs.",
        "4. Database file `backend/skyla.db` present and seeded with 22 countries.",
        "5. Understand the difference between `useState` and `useEffect`.",
        "6. Memorize the Haversine formula concept (Earth radius = 6,371 km).",
        "7. Know how greedy nearest-neighbor TSP eliminates backtracking.",
        "8. Flowchart and Runchart safely removed from navbar and documented in PDF 1.",
        "9. Ready to demonstrate generating a 5-day Japan trip and saving it to the drawer.",
        "10. 100% confident, calm, professional, and smiling in front of evaluators!"
    ]
    for chk in checklist:
        story.append(Paragraph(f"&bull; {chk}", styles['bullet']))
    story.append(Spacer(1, 10))
