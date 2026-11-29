import{t as e,x as t}from"./LoaderHider-L7Y7xzIG.js";import{a as n,i as r}from"./storageKey-C1Q5HhOi.js";import{t as i}from"./BlogArticlePage-DKS5L2C1.js";var a=n(),o=t(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(e,{children:(0,s.jsx)(i,{article:{title:`Replication and Sharding Explained`,description:`Copies for safety and reads, partitions for size. How database replication works, what replication lag breaks, how to choose a shard key, and the problems sharding brings.`,date:`2026-11-24`,urlPath:`/blog/essentials/replication-and-sharding-explained/`,html:`<p>One database server eventually isn&#39;t enough: too many reads, too much data, or too much risk if it dies. There are two answers, and they solve different problems. <strong>Replication</strong> copies the same data to several machines. <strong>Sharding</strong> splits the data so each machine holds a part.</p>
<h2 id="replication-the-same-data-several-times">Replication: The Same Data, Several Times</h2>
<p>The most common setup has one <strong>primary</strong> (also called leader) that takes all writes, and several <strong>replicas</strong> (followers) that receive a copy of every change.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>          writes</span></span>
<span class="line"><span>app ───────────────► primary</span></span>
<span class="line"><span>  │                   │  │</span></span>
<span class="line"><span>  │ reads             ▼  ▼</span></span>
<span class="line"><span>  └──────────► replica  replica</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>What it gives you:</p>
<ul>
<li><strong>More read capacity:</strong> spread reads over the replicas.</li>
<li><strong>Safety:</strong> if the primary dies, a replica is promoted and takes over.</li>
<li><strong>Closer data:</strong> a replica in another region serves local users faster.</li>
</ul>
<p>What it doesn&#39;t give you: more <strong>write</strong> capacity. Every write still goes through one primary.</p>
<h3 id="synchronous-or-asynchronous">Synchronous or Asynchronous</h3>
<ul>
<li><strong>Synchronous:</strong> the primary waits until a replica confirms before answering &quot;saved&quot;. No data is lost if the primary dies, but every write is slower, and a stuck replica blocks writes.</li>
<li><strong>Asynchronous:</strong> the primary answers at once and sends the change afterward. Fast, but the last changes can be lost in a crash, and replicas are slightly behind.</li>
</ul>
<p>Most setups are asynchronous, sometimes with one synchronous replica as a safe backup.</p>
<h3 id="replication-lag">Replication Lag</h3>
<p>With asynchronous replicas, a replica can be a few milliseconds, or in bad moments seconds, behind. That causes classic bugs:</p>
<ul>
<li>A user edits their profile, the page reloads from a replica, and the old name shows. Fix: <strong>read your own writes</strong> from the primary for a short time after a change.</li>
<li>Two reads hit two replicas at different points, and data seems to go back in time. Fix: send a user&#39;s reads to the same replica.</li>
</ul>
<h2 id="sharding-splitting-the-data">Sharding: Splitting the Data</h2>
<p>When the data or the writes don&#39;t fit on one primary, you <strong>shard</strong> (or partition): each shard is a separate database holding some of the rows.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>user_id 1–1M   ─► shard A</span></span>
<span class="line"><span>user_id 1M–2M  ─► shard B</span></span>
<span class="line"><span>user_id 2M–3M  ─► shard C</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>Each shard takes only its part of the writes and storage, so capacity grows with the number of shards. Each shard is usually replicated too.</p>
<h3 id="choosing-the-shard-key">Choosing the Shard Key</h3>
<p>The <strong>shard key</strong> decides where each row goes. It&#39;s the most important decision, and hard to change later.</p>
<ul>
<li><strong>Range-based</strong> (user IDs 1–1M on shard A…): easy range queries, but new users all land on the last shard, a <strong>hot shard</strong>.</li>
<li><strong>Hash-based</strong> (hash of the user ID, modulo the number of shards): spreads load evenly, but range queries must ask every shard.</li>
<li><strong>Consistent hashing</strong> places shards on a ring, so adding a shard moves only a small part of the data instead of almost all of it.</li>
</ul>
<p>A good shard key:</p>
<ul>
<li>spreads writes evenly, with no single huge customer or celebrity on one shard,</li>
<li>keeps data read together on the same shard, like all of a user&#39;s orders under the user ID.</li>
</ul>
<h3 id="what-sharding-makes-hard">What Sharding Makes Hard</h3>
<ul>
<li><strong>Queries across shards:</strong> &quot;top 10 products of all users&quot; must ask every shard and merge the results.</li>
<li><strong>Joins across shards:</strong> usually done in the application, or avoided by keeping related data together.</li>
<li><strong>Transactions across shards:</strong> need distributed transactions, or a design that avoids them, like the outbox pattern.</li>
<li><strong>Rebalancing:</strong> moving data when adding shards, without downtime.</li>
<li><strong>Unique IDs:</strong> auto-increment per shard collides, so use UUIDs or an ID generator.</li>
</ul>
<p>That&#39;s why sharding is the last step, after caching, query tuning, a bigger machine and read replicas.</p>
<h2 id="replication-vs-sharding">Replication vs Sharding</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Replication</th>
<th>Sharding</th>
</tr>
</thead>
<tbody><tr>
<td>Each machine holds</td>
<td>All the data</td>
<td>Part of the data</td>
</tr>
<tr>
<td>More read capacity</td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td>More write capacity</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td>Survives a machine failure</td>
<td>Yes</td>
<td>Only with replication</td>
</tr>
<tr>
<td>Complexity</td>
<td>Moderate</td>
<td>High</td>
</tr>
</tbody></table>
</div>
<p>Large systems use both: each shard is a small primary with its replicas.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Replication copies all data to replicas: more reads, safety, and nearby copies, but not more writes.</li>
<li>Asynchronous replicas lag; read your own writes from the primary after a change.</li>
<li>Sharding splits data across databases: more writes and storage, but harder queries, joins and transactions.</li>
<li>Choose a shard key that spreads load evenly and keeps data read together on one shard.</li>
<li>Shard last, after caching, tuning, scaling up and replicas.</li>
</ol>
`,headings:[{id:`replication-the-same-data-several-times`,text:`Replication: The Same Data, Several Times`},{id:`sharding-splitting-the-data`,text:`Sharding: Splitting the Data`},{id:`replication-vs-sharding`,text:`Replication vs Sharding`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,description:`Your app is getting slow under load. Should you buy a bigger server or add more servers? Learn vertical and horizontal scaling, why stateless servers make scaling easy, and where sessions and files should go instead.`,date:`2026-11-24`,urlPath:`/blog/essentials/vertical-vs-horizontal-scaling/`},{title:`Securing a Spring Boot API: Authentication Basics`,description:`Protect a Spring Boot REST API with Spring Security. Authentication vs authorization, a SecurityFilterChain with public and protected endpoints, roles, password hashing, HTTP Basic, stateless APIs and CSRF, JWT tokens, and testing it all.`,date:`2026-11-24`,urlPath:`/blog/essentials/securing-a-spring-boot-api/`},{title:`SQL vs NoSQL: How to Choose a Database`,description:`Relational, document, key-value, wide-column and graph databases, what each is good at, and a simple way to choose. Spoiler, PostgreSQL is the right default more often than you'd think.`,date:`2026-11-24`,urlPath:`/blog/essentials/sql-vs-nosql/`},{title:`State in React: useState and Re-renders`,description:`Why changing a variable doesn't update the screen, and how state does. useState, re-renders, the state snapshot and functional updates, updating objects and arrays without mutating them, derived values, and lifting state up.`,date:`2026-11-24`,urlPath:`/blog/essentials/react-state-usestate/`}],relatedPages:[{title:`Databases and JPA interview questions`,description:`Practice database and JPA interview questions on the N+1 problem, lost updates and locking, Hibernate caches, indexes, and ACID, with clear answers and code.`,urlPath:`/interview/databases-jpa/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}]},sectionPosts:[{title:`Angular Signals Explained: signal, computed, effect and More`,urlPath:`/blog/essentials/angular-signals-explained/`},{title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,urlPath:`/blog/essentials/dockerize-a-spring-boot-app/`},{title:`Java Virtual Threads Explained: When and How to Use Them`,urlPath:`/blog/essentials/java-virtual-threads-explained/`},{title:`useMemo vs useCallback in React: When You Actually Need Them`,urlPath:`/blog/essentials/usememo-vs-usecallback/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,urlPath:`/blog/essentials/web-push-notifications-explained/`},{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`},{title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,urlPath:`/blog/essentials/uber-agent-skills-evals/`},{title:`nginx2root: What the New nginx Flaws Teach About Protecting Your Origin`,urlPath:`/blog/essentials/cloudflare-nginx2root/`},{title:`Should You Scale PostgreSQL Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-postgresql-vertically-or-horizontally/`},{title:`How to Publish Your First Expo App on the Google Play Store`,urlPath:`/blog/essentials/publish-expo-app-google-play/`},{title:`LEAD and LAG in SQL, Explained with Examples`,urlPath:`/blog/essentials/lead-and-lag-in-sql/`},{title:`Should You Scale Your Database Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-database-vertically-or-horizontally/`},{title:`Classes and Objects in Java`,urlPath:`/blog/essentials/java-classes-and-objects/`},{title:`Control Flow in Java: if, switch and Loops`,urlPath:`/blog/essentials/java-control-flow-if-switch-loops/`},{title:`CSS Basics: Selectors, the Box Model and Units`,urlPath:`/blog/essentials/css-basics/`},{title:`Database Indexes Explained`,urlPath:`/blog/essentials/database-indexes-explained/`},{title:`Dependency Injection in Spring, Explained`,urlPath:`/blog/essentials/spring-dependency-injection-explained/`},{title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,urlPath:`/blog/essentials/java-exceptions-explained/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,urlPath:`/blog/essentials/fetching-data-in-react/`},{title:`Forms in React: Controlled Inputs and Validation`,urlPath:`/blog/essentials/forms-in-react/`},{title:`How to Approach a System Design Interview`,urlPath:`/blog/essentials/how-to-approach-a-system-design-interview/`},{title:`HTML Basics: Elements, Forms and Accessibility`,urlPath:`/blog/essentials/html-basics/`},{title:`Inheritance, Interfaces and Polymorphism in Java`,urlPath:`/blog/essentials/java-inheritance-interfaces-polymorphism/`},{title:`Java Basics: Variables, Types and Operators`,urlPath:`/blog/essentials/java-variables-types-and-operators/`},{title:`Java Concurrency Basics: Threads, Executors and Virtual Threads`,urlPath:`/blog/essentials/java-concurrency-basics/`},{title:`JavaScript Basics: Variables, Functions, Arrays and Objects`,urlPath:`/blog/essentials/javascript-basics/`},{title:`JDBC and JPA Basics: How Java Talks to a Database`,urlPath:`/blog/essentials/jdbc-and-jpa-basics/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,urlPath:`/blog/essentials/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,urlPath:`/blog/essentials/load-balancers-explained/`},{title:`Maven and Gradle Basics for Java Projects`,urlPath:`/blog/essentials/maven-and-gradle-basics/`},{title:`Message Queues and Event Streaming Explained`,urlPath:`/blog/essentials/message-queues-explained/`},{title:`Modern JavaScript for React: Arrow Functions, Destructuring, Spread and Modules`,urlPath:`/blog/essentials/modern-javascript-for-react/`},{title:`Promises and async/await Explained`,urlPath:`/blog/essentials/promises-and-async-await-explained/`},{title:`React Components, JSX and Props Explained`,urlPath:`/blog/essentials/react-components-jsx-and-props/`},{title:`Records, Enums and Sealed Classes in Modern Java`,urlPath:`/blog/essentials/java-records-enums-sealed-classes/`},{title:`Replication and Sharding Explained`,urlPath:`/blog/essentials/replication-and-sharding-explained/`},{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,urlPath:`/blog/essentials/vertical-vs-horizontal-scaling/`},{title:`Securing a Spring Boot API: Authentication Basics`,urlPath:`/blog/essentials/securing-a-spring-boot-api/`},{title:`SQL vs NoSQL: How to Choose a Database`,urlPath:`/blog/essentials/sql-vs-nosql/`},{title:`State in React: useState and Re-renders`,urlPath:`/blog/essentials/react-state-usestate/`},{title:`Testing React Components with Testing Library`,urlPath:`/blog/essentials/testing-react-components/`},{title:`The CAP Theorem and Consistency Models, Explained`,urlPath:`/blog/essentials/cap-theorem-and-consistency-models/`},{title:`The DOM Explained: Select, Change and Listen`,urlPath:`/blog/essentials/the-dom-explained/`},{title:`TypeScript for React: Props, State and Events`,urlPath:`/blog/essentials/typescript-for-react/`},{title:`useEffect Explained, and When You Don't Need It`,urlPath:`/blog/essentials/react-useeffect-explained/`},{title:`Build a REST API With Spring Boot, Step by Step`,urlPath:`/blog/essentials/build-a-rest-api-with-spring-boot/`},{title:`Java Collections Explained: List, Set, Map and Queue`,urlPath:`/blog/essentials/java-collections-explained/`},{title:`Java Streams and Lambdas Explained With Real Examples`,urlPath:`/blog/essentials/java-streams-and-lambdas-explained/`},{title:`Unit Testing in Java With JUnit: A Beginner's Guide`,urlPath:`/blog/essentials/unit-testing-java-with-junit/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,urlPath:`/blog/essentials/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,urlPath:`/blog/essentials/rest-api-design-best-practices/`},{title:`SQL Joins Explained With One Small Example`,urlPath:`/blog/essentials/sql-joins-explained/`},{title:`The JavaScript Event Loop, Explained`,urlPath:`/blog/essentials/javascript-event-loop-explained/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,urlPath:`/blog/essentials/cors-explained/`},{title:`Git Merge vs Rebase, Explained`,urlPath:`/blog/essentials/git-merge-vs-rebase/`},{title:`Backlinks Explained for Developers`,urlPath:`/blog/essentials/backlinks-explained/`},{title:`ROW_NUMBER in SQL, Explained with Examples`,urlPath:`/blog/essentials/row-number-in-sql/`},{title:`Claude Certified Associate (Foundations): A Study Guide`,urlPath:`/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Delete Old Documents and Keep Only the Latest per Type`,urlPath:`/blog/essentials/delete-old-documents-keep-latest-per-type/`},{title:`A Modern CSS Reset, Explained Line by Line`,urlPath:`/blog/essentials/modern-css-reset/`},{title:`What Happens When You Type a URL and Press Enter`,urlPath:`/blog/essentials/what-happens-when-you-type-a-url/`},{title:`How to Read a Stack Trace Without Panicking`,urlPath:`/blog/essentials/how-to-read-a-stack-trace/`},{title:`How to Undo Almost Anything in Git`,urlPath:`/blog/essentials/how-to-undo-almost-anything-in-git/`},{title:`Big O Notation Explained, With Examples`,urlPath:`/blog/essentials/big-o-notation-explained/`},{title:`12 Practical Web Projects to Master HTML, CSS & JavaScript`,urlPath:`/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`}],learningPaths:[{slug:`system-design`,name:`System Design`,href:`/blog/essentials/replication-and-sharding-explained/`,stepNumber:7,stepCount:22,stageNumber:2,stageTitle:`Data`,previous:{href:`/learning-paths/system-design/database-indexes-explained/`,title:`Database Indexes Explained`},next:{href:`/learning-paths/system-design/scale-database-vertically-or-horizontally/`,title:`Should You Scale Your Database Vertically or Horizontally?`}}]})})}));