import{t as e,x as t}from"./LoaderHider-L7Y7xzIG.js";import{a as n,i as r}from"./storageKey-C1Q5HhOi.js";import{t as i}from"./BlogArticlePage-DKS5L2C1.js";var a=n(),o=t(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(e,{children:(0,s.jsx)(i,{article:{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,description:`Your app is getting slow under load. Should you buy a bigger server or add more servers? Learn vertical and horizontal scaling, why stateless servers make scaling easy, and where sessions and files should go instead.`,date:`2026-11-24`,urlPath:`/blog/essentials/vertical-vs-horizontal-scaling/`,html:`<p>Your app works fine for 100 users. At 10,000, pages slow down and the CPU sits at 100%. There are two ways to handle more load, and one design rule that makes the better way possible.</p>
<h2 id="vertical-scaling-a-bigger-machine">Vertical Scaling: A Bigger Machine</h2>
<p><strong>Scaling up</strong> means giving the server more CPU, memory or faster disks.</p>
<ul>
<li><strong>Simple:</strong> no code changes, often just a restart on a larger instance.</li>
<li><strong>Limited:</strong> the biggest machine you can buy has a ceiling, and the price grows faster than the power.</li>
<li><strong>Fragile:</strong> it&#39;s still one machine. When it fails or restarts for an update, everything is down.</li>
</ul>
<p>Vertical scaling is a good first step, and often the right one for databases, which are hard to split. But it doesn&#39;t take you far.</p>
<h2 id="horizontal-scaling-more-machines">Horizontal Scaling: More Machines</h2>
<p><strong>Scaling out</strong> means running several copies of the server behind a load balancer, which spreads the requests between them.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>              ┌─ server 1</span></span>
<span class="line"><span>users ─ load ─┼─ server 2</span></span>
<span class="line"><span>      balancer└─ server 3</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><ul>
<li><strong>Nearly no ceiling:</strong> need more capacity? Add servers.</li>
<li><strong>Resilient:</strong> if one server dies, the others keep serving.</li>
<li><strong>Elastic:</strong> in the cloud, auto scaling adds servers at peak and removes them at night.</li>
</ul>
<p>The catch: it only works if any server can answer any request. That&#39;s what &quot;stateless&quot; means.</p>
<h2 id="stateless-servers">Stateless Servers</h2>
<p>A <strong>stateful</strong> server keeps something about the user in its own memory or disk: a login session, a shopping cart, an uploaded file. The next request has to come back to the same server, or that data is missing.</p>
<p>A <strong>stateless</strong> server keeps nothing between requests. Everything it needs comes with the request or from a shared store. Then:</p>
<ul>
<li>the load balancer can send each request anywhere,</li>
<li>a server can be added, restarted or removed at any time,</li>
<li>a crash loses nothing but the requests in progress.</li>
</ul>
<h3 id="where-the-state-goes-instead">Where the State Goes Instead</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>State</th>
<th>Stateful (avoid)</th>
<th>Stateless (prefer)</th>
</tr>
</thead>
<tbody><tr>
<td>Login session</td>
<td>In the server&#39;s memory</td>
<td>In Redis, or a signed token (like a JWT)</td>
</tr>
<tr>
<td>Shopping cart</td>
<td>In the server&#39;s memory</td>
<td>In the database or Redis</td>
</tr>
<tr>
<td>Uploaded files</td>
<td>On the server&#39;s disk</td>
<td>In object storage, like S3</td>
</tr>
<tr>
<td>Cache</td>
<td>Only in local memory</td>
<td>A shared cache (Redis), local cache as extra</td>
</tr>
<tr>
<td>Scheduled jobs</td>
<td>A timer in every server</td>
<td>A job queue, or one scheduler</td>
</tr>
</tbody></table>
</div>
<h3 id="what-about-sticky-sessions">What About Sticky Sessions?</h3>
<p>A load balancer can send each user back to the same server (&quot;sticky sessions&quot;). It&#39;s a quick fix for a stateful app, but it brings the problems back: uneven load, and lost sessions when that server dies. Treat it as a stopgap, not a design.</p>
<h2 id="where-scaling-gets-hard-the-data">Where Scaling Gets Hard: The Data</h2>
<p>Stateless servers scale easily because they push the state elsewhere, usually to the database. So the database becomes the bottleneck. The next tools are:</p>
<ol>
<li><strong>Caching</strong> frequent reads in memory.</li>
<li><strong>Read replicas</strong> that serve reads while one primary takes writes.</li>
<li><strong>Sharding</strong> that splits the data over several databases.</li>
</ol>
<p>Each one is more complex than the last, so use them in that order and only when the numbers say you need to.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Vertical scaling (a bigger machine) is simple but limited and still a single point of failure.</li>
<li>Horizontal scaling (more machines behind a load balancer) has almost no ceiling and survives failures.</li>
<li>Horizontal scaling needs stateless servers: no sessions, carts or files kept on one server.</li>
<li>Put state in shared stores: Redis, the database, object storage.</li>
<li>After the servers, the database is the bottleneck: cache, then replicas, then shards.</li>
</ol>
`,headings:[{id:`vertical-scaling-a-bigger-machine`,text:`Vertical Scaling: A Bigger Machine`},{id:`horizontal-scaling-more-machines`,text:`Horizontal Scaling: More Machines`},{id:`stateless-servers`,text:`Stateless Servers`},{id:`where-scaling-gets-hard-the-data`,text:`Where Scaling Gets Hard: The Data`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Securing a Spring Boot API: Authentication Basics`,description:`Protect a Spring Boot REST API with Spring Security. Authentication vs authorization, a SecurityFilterChain with public and protected endpoints, roles, password hashing, HTTP Basic, stateless APIs and CSRF, JWT tokens, and testing it all.`,date:`2026-11-24`,urlPath:`/blog/essentials/securing-a-spring-boot-api/`},{title:`SQL vs NoSQL: How to Choose a Database`,description:`Relational, document, key-value, wide-column and graph databases, what each is good at, and a simple way to choose. Spoiler, PostgreSQL is the right default more often than you'd think.`,date:`2026-11-24`,urlPath:`/blog/essentials/sql-vs-nosql/`},{title:`State in React: useState and Re-renders`,description:`Why changing a variable doesn't update the screen, and how state does. useState, re-renders, the state snapshot and functional updates, updating objects and arrays without mutating them, derived values, and lifting state up.`,date:`2026-11-24`,urlPath:`/blog/essentials/react-state-usestate/`},{title:`Testing React Components with Testing Library`,description:`Test what users see, not how components are built. Set up Vitest and React Testing Library, find elements by role and label, simulate clicks and typing with user-event, test async data with findBy, mock fetch, and avoid the common mistakes.`,date:`2026-11-24`,urlPath:`/blog/essentials/testing-react-components/`}],relatedPages:[{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}]},sectionPosts:[{title:`Angular Signals Explained: signal, computed, effect and More`,urlPath:`/blog/essentials/angular-signals-explained/`},{title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,urlPath:`/blog/essentials/dockerize-a-spring-boot-app/`},{title:`Java Virtual Threads Explained: When and How to Use Them`,urlPath:`/blog/essentials/java-virtual-threads-explained/`},{title:`useMemo vs useCallback in React: When You Actually Need Them`,urlPath:`/blog/essentials/usememo-vs-usecallback/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,urlPath:`/blog/essentials/web-push-notifications-explained/`},{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`},{title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,urlPath:`/blog/essentials/uber-agent-skills-evals/`},{title:`nginx2root: What the New nginx Flaws Teach About Protecting Your Origin`,urlPath:`/blog/essentials/cloudflare-nginx2root/`},{title:`Should You Scale PostgreSQL Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-postgresql-vertically-or-horizontally/`},{title:`How to Publish Your First Expo App on the Google Play Store`,urlPath:`/blog/essentials/publish-expo-app-google-play/`},{title:`LEAD and LAG in SQL, Explained with Examples`,urlPath:`/blog/essentials/lead-and-lag-in-sql/`},{title:`Should You Scale Your Database Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-database-vertically-or-horizontally/`},{title:`Classes and Objects in Java`,urlPath:`/blog/essentials/java-classes-and-objects/`},{title:`Control Flow in Java: if, switch and Loops`,urlPath:`/blog/essentials/java-control-flow-if-switch-loops/`},{title:`CSS Basics: Selectors, the Box Model and Units`,urlPath:`/blog/essentials/css-basics/`},{title:`Database Indexes Explained`,urlPath:`/blog/essentials/database-indexes-explained/`},{title:`Dependency Injection in Spring, Explained`,urlPath:`/blog/essentials/spring-dependency-injection-explained/`},{title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,urlPath:`/blog/essentials/java-exceptions-explained/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,urlPath:`/blog/essentials/fetching-data-in-react/`},{title:`Forms in React: Controlled Inputs and Validation`,urlPath:`/blog/essentials/forms-in-react/`},{title:`How to Approach a System Design Interview`,urlPath:`/blog/essentials/how-to-approach-a-system-design-interview/`},{title:`HTML Basics: Elements, Forms and Accessibility`,urlPath:`/blog/essentials/html-basics/`},{title:`Inheritance, Interfaces and Polymorphism in Java`,urlPath:`/blog/essentials/java-inheritance-interfaces-polymorphism/`},{title:`Java Basics: Variables, Types and Operators`,urlPath:`/blog/essentials/java-variables-types-and-operators/`},{title:`Java Concurrency Basics: Threads, Executors and Virtual Threads`,urlPath:`/blog/essentials/java-concurrency-basics/`},{title:`JavaScript Basics: Variables, Functions, Arrays and Objects`,urlPath:`/blog/essentials/javascript-basics/`},{title:`JDBC and JPA Basics: How Java Talks to a Database`,urlPath:`/blog/essentials/jdbc-and-jpa-basics/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,urlPath:`/blog/essentials/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,urlPath:`/blog/essentials/load-balancers-explained/`},{title:`Maven and Gradle Basics for Java Projects`,urlPath:`/blog/essentials/maven-and-gradle-basics/`},{title:`Message Queues and Event Streaming Explained`,urlPath:`/blog/essentials/message-queues-explained/`},{title:`Modern JavaScript for React: Arrow Functions, Destructuring, Spread and Modules`,urlPath:`/blog/essentials/modern-javascript-for-react/`},{title:`Promises and async/await Explained`,urlPath:`/blog/essentials/promises-and-async-await-explained/`},{title:`React Components, JSX and Props Explained`,urlPath:`/blog/essentials/react-components-jsx-and-props/`},{title:`Records, Enums and Sealed Classes in Modern Java`,urlPath:`/blog/essentials/java-records-enums-sealed-classes/`},{title:`Replication and Sharding Explained`,urlPath:`/blog/essentials/replication-and-sharding-explained/`},{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,urlPath:`/blog/essentials/vertical-vs-horizontal-scaling/`},{title:`Securing a Spring Boot API: Authentication Basics`,urlPath:`/blog/essentials/securing-a-spring-boot-api/`},{title:`SQL vs NoSQL: How to Choose a Database`,urlPath:`/blog/essentials/sql-vs-nosql/`},{title:`State in React: useState and Re-renders`,urlPath:`/blog/essentials/react-state-usestate/`},{title:`Testing React Components with Testing Library`,urlPath:`/blog/essentials/testing-react-components/`},{title:`The CAP Theorem and Consistency Models, Explained`,urlPath:`/blog/essentials/cap-theorem-and-consistency-models/`},{title:`The DOM Explained: Select, Change and Listen`,urlPath:`/blog/essentials/the-dom-explained/`},{title:`TypeScript for React: Props, State and Events`,urlPath:`/blog/essentials/typescript-for-react/`},{title:`useEffect Explained, and When You Don't Need It`,urlPath:`/blog/essentials/react-useeffect-explained/`},{title:`Build a REST API With Spring Boot, Step by Step`,urlPath:`/blog/essentials/build-a-rest-api-with-spring-boot/`},{title:`Java Collections Explained: List, Set, Map and Queue`,urlPath:`/blog/essentials/java-collections-explained/`},{title:`Java Streams and Lambdas Explained With Real Examples`,urlPath:`/blog/essentials/java-streams-and-lambdas-explained/`},{title:`Unit Testing in Java With JUnit: A Beginner's Guide`,urlPath:`/blog/essentials/unit-testing-java-with-junit/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,urlPath:`/blog/essentials/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,urlPath:`/blog/essentials/rest-api-design-best-practices/`},{title:`SQL Joins Explained With One Small Example`,urlPath:`/blog/essentials/sql-joins-explained/`},{title:`The JavaScript Event Loop, Explained`,urlPath:`/blog/essentials/javascript-event-loop-explained/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,urlPath:`/blog/essentials/cors-explained/`},{title:`Git Merge vs Rebase, Explained`,urlPath:`/blog/essentials/git-merge-vs-rebase/`},{title:`Backlinks Explained for Developers`,urlPath:`/blog/essentials/backlinks-explained/`},{title:`ROW_NUMBER in SQL, Explained with Examples`,urlPath:`/blog/essentials/row-number-in-sql/`},{title:`Claude Certified Associate (Foundations): A Study Guide`,urlPath:`/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Delete Old Documents and Keep Only the Latest per Type`,urlPath:`/blog/essentials/delete-old-documents-keep-latest-per-type/`},{title:`A Modern CSS Reset, Explained Line by Line`,urlPath:`/blog/essentials/modern-css-reset/`},{title:`What Happens When You Type a URL and Press Enter`,urlPath:`/blog/essentials/what-happens-when-you-type-a-url/`},{title:`How to Read a Stack Trace Without Panicking`,urlPath:`/blog/essentials/how-to-read-a-stack-trace/`},{title:`How to Undo Almost Anything in Git`,urlPath:`/blog/essentials/how-to-undo-almost-anything-in-git/`},{title:`Big O Notation Explained, With Examples`,urlPath:`/blog/essentials/big-o-notation-explained/`},{title:`12 Practical Web Projects to Master HTML, CSS & JavaScript`,urlPath:`/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`}],learningPaths:[{slug:`system-design`,name:`System Design`,href:`/blog/essentials/vertical-vs-horizontal-scaling/`,stepNumber:3,stepCount:22,stageNumber:1,stageTitle:`Foundations`,previous:{href:`/learning-paths/system-design/latency-numbers-every-engineer-should-know/`,title:`Latency, Throughput and the Numbers Every Engineer Should Know`},next:{href:`/learning-paths/system-design/rest-api-design-best-practices/`,title:`REST API Design: 10 Rules That Age Well`}}]})})}));