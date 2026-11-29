import{t as e,x as t}from"./LoaderHider-L7Y7xzIG.js";import{a as n,i as r}from"./storageKey-C1Q5HhOi.js";import{t as i}from"./BlogArticlePage-DKS5L2C1.js";var a=n(),o=t(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(e,{children:(0,s.jsx)(i,{article:{title:`How to Approach a System Design Interview`,description:`A repeatable plan for a 45-minute system design interview, from requirements and estimates to the high-level design, deep dives and trade-offs, with the mistakes that cost candidates the most.`,date:`2026-11-24`,urlPath:`/blog/essentials/how-to-approach-a-system-design-interview/`,html:`<p>&quot;Design a URL shortener.&quot; You have 45 minutes and an empty whiteboard. The interviewer isn&#39;t looking for one right answer: they want to see how you think, choose and explain. A simple, repeatable plan keeps you calm and makes sure you show all of it.</p>
<h2 id="the-plan-at-a-glance">The Plan at a Glance</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Step</th>
<th>Time</th>
</tr>
</thead>
<tbody><tr>
<td>1. Clarify the requirements</td>
<td>5 min</td>
</tr>
<tr>
<td>2. Estimate the scale</td>
<td>3–5 min</td>
</tr>
<tr>
<td>3. Define the API and data</td>
<td>5 min</td>
</tr>
<tr>
<td>4. Draw the high-level design</td>
<td>10 min</td>
</tr>
<tr>
<td>5. Deep dive into the hard parts</td>
<td>15 min</td>
</tr>
<tr>
<td>6. Wrap up: trade-offs, failures</td>
<td>5 min</td>
</tr>
</tbody></table>
</div>
<h2 id="1-clarify-the-requirements">1. Clarify the Requirements</h2>
<p>Never start drawing straight away. Ask questions, and write the answers down.</p>
<p><strong>Functional requirements:</strong> what the system does.</p>
<blockquote>
<p>&quot;Users create a short link from a long URL, and visiting the short link redirects. Do links expire? Can users choose a custom alias? Do we need click statistics?&quot;</p>
</blockquote>
<p><strong>Non-functional requirements:</strong> how well it must do it.</p>
<blockquote>
<p>&quot;How many users? Is it read-heavy? How fast must a redirect be? Can a link ever be lost?&quot;</p>
</blockquote>
<p>Then agree on the scope: &quot;I&#39;ll focus on creating and redirecting, and leave statistics for the end if we have time.&quot;</p>
<h2 id="2-estimate-the-scale">2. Estimate the Scale</h2>
<p>Quick, round numbers tell you what the design must handle:</p>
<blockquote>
<p>&quot;100 million new links a month is about 40 per second. Reads are 100 times more: 4,000 per second, maybe 10,000 at peak. Each link is about 500 bytes, so 50 GB a month, 3 TB over 5 years.&quot;</p>
</blockquote>
<p>Then say what it means: &quot;Reads dominate, so caching is key. The data fits in one database for years.&quot;</p>
<h2 id="3-define-the-api-and-the-data">3. Define the API and the Data</h2>
<p>A few lines make everything after them concrete:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /links        { url, alias? }  → { code }</span></span>
<span class="line"><span>GET  /{code}       → 302 redirect to the long URL</span></span>
<span class="line"><span></span></span>
<span class="line"><span>links(code PK, long_url, created_at, expires_at)</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><h2 id="4-draw-the-high-level-design">4. Draw the High-Level Design</h2>
<p>Draw the main path end to end, with simple boxes: clients, load balancer, app servers, cache, database. Walk through one request out loud:</p>
<blockquote>
<p>&quot;A redirect hits the load balancer, then a stateless app server. It checks Redis for the code; on a miss it reads the database and fills the cache. Then it returns a 302.&quot;</p>
</blockquote>
<p>Keep it simple and working first. The interviewer will push you toward the interesting parts.</p>
<h2 id="5-deep-dive-into-the-hard-parts">5. Deep Dive Into the Hard Parts</h2>
<p>Pick, or let the interviewer pick, the two or three parts that make this problem hard. For a URL shortener: generating unique codes, caching hot links, and handling traffic spikes.</p>
<p>For each one:</p>
<ol>
<li><strong>State the problem:</strong> &quot;Two servers could generate the same random code.&quot;</li>
<li><strong>Give options:</strong> &quot;Check and retry, a counter encoded in base 62, or pre-generated ranges per server.&quot;</li>
<li><strong>Choose, and say why:</strong> &quot;Ranges per server: no collisions and no central call per link. The cost is unused codes when a server restarts, which is fine.&quot;</li>
</ol>
<p>That three-part shape, problem, options, choice with a reason, is what interviewers listen for.</p>
<h2 id="6-wrap-up">6. Wrap Up</h2>
<p>Finish with what could go wrong and how the design copes:</p>
<ul>
<li>What if the cache or the database fails?</li>
<li>Where is the bottleneck at 10 times the traffic?</li>
<li>What would you monitor? What would you build next?</li>
</ul>
<h2 id="mistakes-that-cost-the-most">Mistakes That Cost the Most</h2>
<ul>
<li><strong>Designing before asking.</strong> You may solve the wrong problem.</li>
<li><strong>Going silent.</strong> Think out loud; the reasoning is what&#39;s being graded.</li>
<li><strong>Buzzword boxes.</strong> Don&#39;t add Kafka, microservices and sharding unless the numbers call for them. Say <em>why</em> each box exists.</li>
<li><strong>One perfect answer.</strong> Every choice has a cost. Name it before the interviewer does.</li>
<li><strong>Ignoring hints.</strong> When the interviewer asks &quot;what about…?&quot;, that&#39;s where they want you to go.</li>
</ul>
<h2 id="how-to-practice">How to Practice</h2>
<ol>
<li>Learn the building blocks: load balancers, caches, databases, replication, sharding, queues.</li>
<li>Do classic problems on paper, out loud, with a 45-minute timer, before reading a solution.</li>
<li>Read designs, then redo them a week later without looking.</li>
</ol>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Clarify functional and non-functional requirements, and agree on the scope.</li>
<li>Estimate the scale with round numbers, and say what they mean for the design.</li>
<li>Write the API and data model, then draw and walk through a simple design.</li>
<li>Deep dive into the hard parts: problem, options, choice with a reason.</li>
<li>Wrap up with failures, bottlenecks and monitoring, and think out loud the whole time.</li>
</ol>
`,headings:[{id:`the-plan-at-a-glance`,text:`The Plan at a Glance`},{id:`1-clarify-the-requirements`,text:`1. Clarify the Requirements`},{id:`2-estimate-the-scale`,text:`2. Estimate the Scale`},{id:`3-define-the-api-and-the-data`,text:`3. Define the API and the Data`},{id:`4-draw-the-high-level-design`,text:`4. Draw the High-Level Design`},{id:`5-deep-dive-into-the-hard-parts`,text:`5. Deep Dive Into the Hard Parts`},{id:`6-wrap-up`,text:`6. Wrap Up`},{id:`mistakes-that-cost-the-most`,text:`Mistakes That Cost the Most`},{id:`how-to-practice`,text:`How to Practice`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`HTML Basics: Elements, Forms and Accessibility`,description:`The HTML every web developer needs. A page's structure, headings and text, links and images, lists, semantic elements like header, nav and main, forms with labels, and the accessibility habits that make a page usable by everyone.`,date:`2026-11-24`,urlPath:`/blog/essentials/html-basics/`},{title:`Inheritance, Interfaces and Polymorphism in Java`,description:`Share behavior and write flexible code in Java. Interfaces and default methods, abstract classes, extends and super, overriding, polymorphism, instanceof patterns, and why composition is often better than inheritance.`,date:`2026-11-24`,urlPath:`/blog/essentials/java-inheritance-interfaces-polymorphism/`},{title:`Java Basics: Variables, Types and Operators`,description:`Your first Java building blocks. Variables and var, the eight primitive types, String, arithmetic and its traps (integer division, overflow, decimals), comparison and logical operators, and converting between types.`,date:`2026-11-24`,urlPath:`/blog/essentials/java-variables-types-and-operators/`},{title:`Java Concurrency Basics: Threads, Executors and Virtual Threads`,description:`Run work in parallel in Java, safely. Threads, race conditions and how to fix them with synchronized, atomics and concurrent collections, executors and futures, CompletableFuture, and Java 21's virtual threads.`,date:`2026-11-24`,urlPath:`/blog/essentials/java-concurrency-basics/`}],relatedPages:[{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}]},sectionPosts:[{title:`Angular Signals Explained: signal, computed, effect and More`,urlPath:`/blog/essentials/angular-signals-explained/`},{title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,urlPath:`/blog/essentials/dockerize-a-spring-boot-app/`},{title:`Java Virtual Threads Explained: When and How to Use Them`,urlPath:`/blog/essentials/java-virtual-threads-explained/`},{title:`useMemo vs useCallback in React: When You Actually Need Them`,urlPath:`/blog/essentials/usememo-vs-usecallback/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,urlPath:`/blog/essentials/web-push-notifications-explained/`},{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`},{title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,urlPath:`/blog/essentials/uber-agent-skills-evals/`},{title:`nginx2root: What the New nginx Flaws Teach About Protecting Your Origin`,urlPath:`/blog/essentials/cloudflare-nginx2root/`},{title:`Should You Scale PostgreSQL Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-postgresql-vertically-or-horizontally/`},{title:`How to Publish Your First Expo App on the Google Play Store`,urlPath:`/blog/essentials/publish-expo-app-google-play/`},{title:`LEAD and LAG in SQL, Explained with Examples`,urlPath:`/blog/essentials/lead-and-lag-in-sql/`},{title:`Should You Scale Your Database Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-database-vertically-or-horizontally/`},{title:`Classes and Objects in Java`,urlPath:`/blog/essentials/java-classes-and-objects/`},{title:`Control Flow in Java: if, switch and Loops`,urlPath:`/blog/essentials/java-control-flow-if-switch-loops/`},{title:`CSS Basics: Selectors, the Box Model and Units`,urlPath:`/blog/essentials/css-basics/`},{title:`Database Indexes Explained`,urlPath:`/blog/essentials/database-indexes-explained/`},{title:`Dependency Injection in Spring, Explained`,urlPath:`/blog/essentials/spring-dependency-injection-explained/`},{title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,urlPath:`/blog/essentials/java-exceptions-explained/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,urlPath:`/blog/essentials/fetching-data-in-react/`},{title:`Forms in React: Controlled Inputs and Validation`,urlPath:`/blog/essentials/forms-in-react/`},{title:`How to Approach a System Design Interview`,urlPath:`/blog/essentials/how-to-approach-a-system-design-interview/`},{title:`HTML Basics: Elements, Forms and Accessibility`,urlPath:`/blog/essentials/html-basics/`},{title:`Inheritance, Interfaces and Polymorphism in Java`,urlPath:`/blog/essentials/java-inheritance-interfaces-polymorphism/`},{title:`Java Basics: Variables, Types and Operators`,urlPath:`/blog/essentials/java-variables-types-and-operators/`},{title:`Java Concurrency Basics: Threads, Executors and Virtual Threads`,urlPath:`/blog/essentials/java-concurrency-basics/`},{title:`JavaScript Basics: Variables, Functions, Arrays and Objects`,urlPath:`/blog/essentials/javascript-basics/`},{title:`JDBC and JPA Basics: How Java Talks to a Database`,urlPath:`/blog/essentials/jdbc-and-jpa-basics/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,urlPath:`/blog/essentials/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,urlPath:`/blog/essentials/load-balancers-explained/`},{title:`Maven and Gradle Basics for Java Projects`,urlPath:`/blog/essentials/maven-and-gradle-basics/`},{title:`Message Queues and Event Streaming Explained`,urlPath:`/blog/essentials/message-queues-explained/`},{title:`Modern JavaScript for React: Arrow Functions, Destructuring, Spread and Modules`,urlPath:`/blog/essentials/modern-javascript-for-react/`},{title:`Promises and async/await Explained`,urlPath:`/blog/essentials/promises-and-async-await-explained/`},{title:`React Components, JSX and Props Explained`,urlPath:`/blog/essentials/react-components-jsx-and-props/`},{title:`Records, Enums and Sealed Classes in Modern Java`,urlPath:`/blog/essentials/java-records-enums-sealed-classes/`},{title:`Replication and Sharding Explained`,urlPath:`/blog/essentials/replication-and-sharding-explained/`},{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,urlPath:`/blog/essentials/vertical-vs-horizontal-scaling/`},{title:`Securing a Spring Boot API: Authentication Basics`,urlPath:`/blog/essentials/securing-a-spring-boot-api/`},{title:`SQL vs NoSQL: How to Choose a Database`,urlPath:`/blog/essentials/sql-vs-nosql/`},{title:`State in React: useState and Re-renders`,urlPath:`/blog/essentials/react-state-usestate/`},{title:`Testing React Components with Testing Library`,urlPath:`/blog/essentials/testing-react-components/`},{title:`The CAP Theorem and Consistency Models, Explained`,urlPath:`/blog/essentials/cap-theorem-and-consistency-models/`},{title:`The DOM Explained: Select, Change and Listen`,urlPath:`/blog/essentials/the-dom-explained/`},{title:`TypeScript for React: Props, State and Events`,urlPath:`/blog/essentials/typescript-for-react/`},{title:`useEffect Explained, and When You Don't Need It`,urlPath:`/blog/essentials/react-useeffect-explained/`},{title:`Build a REST API With Spring Boot, Step by Step`,urlPath:`/blog/essentials/build-a-rest-api-with-spring-boot/`},{title:`Java Collections Explained: List, Set, Map and Queue`,urlPath:`/blog/essentials/java-collections-explained/`},{title:`Java Streams and Lambdas Explained With Real Examples`,urlPath:`/blog/essentials/java-streams-and-lambdas-explained/`},{title:`Unit Testing in Java With JUnit: A Beginner's Guide`,urlPath:`/blog/essentials/unit-testing-java-with-junit/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,urlPath:`/blog/essentials/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,urlPath:`/blog/essentials/rest-api-design-best-practices/`},{title:`SQL Joins Explained With One Small Example`,urlPath:`/blog/essentials/sql-joins-explained/`},{title:`The JavaScript Event Loop, Explained`,urlPath:`/blog/essentials/javascript-event-loop-explained/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,urlPath:`/blog/essentials/cors-explained/`},{title:`Git Merge vs Rebase, Explained`,urlPath:`/blog/essentials/git-merge-vs-rebase/`},{title:`Backlinks Explained for Developers`,urlPath:`/blog/essentials/backlinks-explained/`},{title:`ROW_NUMBER in SQL, Explained with Examples`,urlPath:`/blog/essentials/row-number-in-sql/`},{title:`Claude Certified Associate (Foundations): A Study Guide`,urlPath:`/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Delete Old Documents and Keep Only the Latest per Type`,urlPath:`/blog/essentials/delete-old-documents-keep-latest-per-type/`},{title:`A Modern CSS Reset, Explained Line by Line`,urlPath:`/blog/essentials/modern-css-reset/`},{title:`What Happens When You Type a URL and Press Enter`,urlPath:`/blog/essentials/what-happens-when-you-type-a-url/`},{title:`How to Read a Stack Trace Without Panicking`,urlPath:`/blog/essentials/how-to-read-a-stack-trace/`},{title:`How to Undo Almost Anything in Git`,urlPath:`/blog/essentials/how-to-undo-almost-anything-in-git/`},{title:`Big O Notation Explained, With Examples`,urlPath:`/blog/essentials/big-o-notation-explained/`},{title:`12 Practical Web Projects to Master HTML, CSS & JavaScript`,urlPath:`/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`}],learningPaths:[{slug:`system-design`,name:`System Design`,href:`/blog/essentials/how-to-approach-a-system-design-interview/`,stepNumber:21,stepCount:22,stageNumber:6,stageTitle:`Interview practice`,previous:{href:`/learning-paths/system-design/news-feed/`,title:`Design a News Feed`},next:{href:`/learning-paths/system-design/system-design-interview-questions/`,title:`System design interview questions`}}]})})}));