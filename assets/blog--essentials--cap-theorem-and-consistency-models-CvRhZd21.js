import{t as e,x as t}from"./LoaderHider-L7Y7xzIG.js";import{a as n,i as r}from"./storageKey-C1Q5HhOi.js";import{t as i}from"./BlogArticlePage-DKS5L2C1.js";var a=n(),o=t(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(e,{children:(0,s.jsx)(i,{article:{title:`The CAP Theorem and Consistency Models, Explained`,description:`What the CAP theorem really says, why "pick two of three" is misleading, and the consistency models you'll actually choose between, from strong consistency to eventual consistency, with PACELC.`,date:`2026-11-24`,urlPath:`/blog/essentials/cap-theorem-and-consistency-models/`,html:`<p>Store data on more than one machine and you face a question a single database never asks: when machines disagree, which answer is right? The CAP theorem names the trade-off, and consistency models describe the choices.</p>
<h2 id="the-cap-theorem">The CAP Theorem</h2>
<p>The three letters:</p>
<ul>
<li><strong>Consistency (C):</strong> every read sees the latest write, as if there were one copy of the data.</li>
<li><strong>Availability (A):</strong> every request to a working node gets an answer, not an error.</li>
<li><strong>Partition tolerance (P):</strong> the system keeps working when the network between nodes breaks.</li>
</ul>
<p>The theorem says: <strong>when the network is partitioned, you must choose between consistency and availability.</strong></p>
<h3 id="why-pick-two-is-misleading">Why &quot;Pick Two&quot; Is Misleading</h3>
<p>You can&#39;t choose to skip partitions: networks do fail, so every distributed system must tolerate them. The real choice is only about <strong>what happens during a partition</strong>:</p>
<ul>
<li><strong>CP:</strong> refuse some requests (return an error or wait) rather than risk stale or conflicting data.</li>
<li><strong>AP:</strong> keep answering on both sides, accepting that the answers may be stale or conflict, and reconcile later.</li>
</ul>
<p>When the network is fine, a good system gives you both.</p>
<h3 id="an-example">An Example</h3>
<p>Two data centers, each with a copy of an account balance of $100. The link between them breaks. A withdrawal of $80 arrives in each one.</p>
<ul>
<li>A <strong>CP</strong> bank refuses the withdrawal in one data center (or both) until the link is back. Some users see errors, but the account never goes below zero.</li>
<li>An <strong>AP</strong> shopping cart accepts additions on both sides and merges the carts later. Nobody sees an error; a removed item might reappear.</li>
</ul>
<p>Money, stock and bookings usually want CP. Carts, likes, view counts and feeds are usually fine with AP.</p>
<h2 id="pacelc-the-trade-off-without-failures">PACELC: The Trade-Off Without Failures</h2>
<p>CAP only talks about partitions. <strong>PACELC</strong> adds the everyday case:</p>
<blockquote>
<p>If there is a <strong>P</strong>artition, choose <strong>A</strong> or <strong>C</strong>. <strong>E</strong>lse, choose <strong>L</strong>atency or <strong>C</strong>onsistency.</p>
</blockquote>
<p>Even with a healthy network, keeping replicas strongly consistent means waiting for other machines on each write. So systems that favor low latency often accept weaker consistency all the time, not just during failures.</p>
<h2 id="consistency-models">Consistency Models</h2>
<p>&quot;Consistent&quot; isn&#39;t on or off. From strongest to weakest:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Model</th>
<th>What a read guarantees</th>
</tr>
</thead>
<tbody><tr>
<td>Strong (linearizable)</td>
<td>The latest write, as if there were one copy</td>
</tr>
<tr>
<td>Sequential</td>
<td>Everyone sees writes in the same order, maybe a bit late</td>
</tr>
<tr>
<td>Causal</td>
<td>If B was caused by A (a reply to a post), everyone sees A first</td>
</tr>
<tr>
<td>Read your own writes</td>
<td>You always see your own changes, others may see them later</td>
</tr>
<tr>
<td>Monotonic reads</td>
<td>You never see data go back in time</td>
</tr>
<tr>
<td>Eventual</td>
<td>If writes stop, all copies end up the same, some time later</td>
</tr>
</tbody></table>
</div>
<p>The weaker models are cheaper and faster. Many apps mix them: strong consistency for payments, read-your-own-writes for profiles, eventual consistency for like counts.</p>
<h2 id="how-systems-get-strong-consistency">How Systems Get Strong Consistency</h2>
<ul>
<li><strong>A single leader</strong> for each piece of data: all writes go through it, in order.</li>
<li><strong>Quorums:</strong> with N copies, a write waits for W of them and a read asks R of them. If <strong>W + R &gt; N</strong>, every read overlaps at least one copy with the latest write. With N = 3, W = 2 and R = 2 is a common choice.</li>
<li><strong>Consensus protocols</strong> like Raft or Paxos, used by etcd, ZooKeeper and many distributed databases, to agree on one order of writes even when machines fail.</li>
</ul>
<h2 id="what-to-say-in-an-interview">What to Say in an Interview</h2>
<p>Don&#39;t just say &quot;we choose AP&quot;. Say which data needs which guarantee, and why:</p>
<blockquote>
<p>&quot;Orders and payments go to a strongly consistent database. The product catalog and the review counts are served from caches and replicas, eventually consistent, because a few seconds of staleness is fine there.&quot;</p>
</blockquote>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>CAP: during a network partition, a system must choose consistency or availability.</li>
<li>Partitions are unavoidable, so the real choice is CP or AP, and only while the network is broken.</li>
<li>PACELC adds the normal case: without failures, choose between latency and consistency.</li>
<li>Consistency is a range, from strong to eventual; read-your-own-writes and causal sit in between.</li>
<li>Choose per kind of data: strong for money and stock, eventual for counts and feeds.</li>
</ol>
`,headings:[{id:`the-cap-theorem`,text:`The CAP Theorem`},{id:`pacelc-the-trade-off-without-failures`,text:`PACELC: The Trade-Off Without Failures`},{id:`consistency-models`,text:`Consistency Models`},{id:`how-systems-get-strong-consistency`,text:`How Systems Get Strong Consistency`},{id:`what-to-say-in-an-interview`,text:`What to Say in an Interview`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`The DOM Explained: Select, Change and Listen`,description:`How JavaScript changes a web page. What the DOM is, selecting elements with querySelector, changing text, classes and attributes, creating and removing elements, listening to events, event delegation, forms, and why React exists.`,date:`2026-11-24`,urlPath:`/blog/essentials/the-dom-explained/`},{title:`TypeScript for React: Props, State and Events`,description:`Type your React components so mistakes show up in the editor. Typing props with optional values and unions, children, useState with null, event handlers, extending HTML element props, and modeling loading states with discriminated unions.`,date:`2026-11-24`,urlPath:`/blog/essentials/typescript-for-react/`},{title:`useEffect Explained, and When You Don't Need It`,description:`What useEffect is for in React, and what it isn't for. Syncing with the outside world, the dependency array, cleanup functions, why effects run twice in development, and the common effects you should replace with plain code.`,date:`2026-11-24`,urlPath:`/blog/essentials/react-useeffect-explained/`},{title:`Build a REST API With Spring Boot, Step by Step`,description:`Build a small book API with Spring Boot 4. A controller, a service, a JPA entity and repository, validation, clear error responses and a test, then try it with curl.`,date:`2026-11-23`,urlPath:`/blog/essentials/build-a-rest-api-with-spring-boot/`}],relatedPages:[{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`},{title:`Sell the Last Ticket Only Once`,description:`Thousands of people try to buy the last seats at the same moment. Learn how to never sell more than you have, with atomic updates, locks, versions and unique constraints, and how to hold a seat while the customer pays.`,urlPath:`/blog/system-design/prevent-overselling/`}]},sectionPosts:[{title:`Angular Signals Explained: signal, computed, effect and More`,urlPath:`/blog/essentials/angular-signals-explained/`},{title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,urlPath:`/blog/essentials/dockerize-a-spring-boot-app/`},{title:`Java Virtual Threads Explained: When and How to Use Them`,urlPath:`/blog/essentials/java-virtual-threads-explained/`},{title:`useMemo vs useCallback in React: When You Actually Need Them`,urlPath:`/blog/essentials/usememo-vs-usecallback/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,urlPath:`/blog/essentials/web-push-notifications-explained/`},{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`},{title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,urlPath:`/blog/essentials/uber-agent-skills-evals/`},{title:`nginx2root: What the New nginx Flaws Teach About Protecting Your Origin`,urlPath:`/blog/essentials/cloudflare-nginx2root/`},{title:`Should You Scale PostgreSQL Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-postgresql-vertically-or-horizontally/`},{title:`How to Publish Your First Expo App on the Google Play Store`,urlPath:`/blog/essentials/publish-expo-app-google-play/`},{title:`LEAD and LAG in SQL, Explained with Examples`,urlPath:`/blog/essentials/lead-and-lag-in-sql/`},{title:`Should You Scale Your Database Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-database-vertically-or-horizontally/`},{title:`Classes and Objects in Java`,urlPath:`/blog/essentials/java-classes-and-objects/`},{title:`Control Flow in Java: if, switch and Loops`,urlPath:`/blog/essentials/java-control-flow-if-switch-loops/`},{title:`CSS Basics: Selectors, the Box Model and Units`,urlPath:`/blog/essentials/css-basics/`},{title:`Database Indexes Explained`,urlPath:`/blog/essentials/database-indexes-explained/`},{title:`Dependency Injection in Spring, Explained`,urlPath:`/blog/essentials/spring-dependency-injection-explained/`},{title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,urlPath:`/blog/essentials/java-exceptions-explained/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,urlPath:`/blog/essentials/fetching-data-in-react/`},{title:`Forms in React: Controlled Inputs and Validation`,urlPath:`/blog/essentials/forms-in-react/`},{title:`How to Approach a System Design Interview`,urlPath:`/blog/essentials/how-to-approach-a-system-design-interview/`},{title:`HTML Basics: Elements, Forms and Accessibility`,urlPath:`/blog/essentials/html-basics/`},{title:`Inheritance, Interfaces and Polymorphism in Java`,urlPath:`/blog/essentials/java-inheritance-interfaces-polymorphism/`},{title:`Java Basics: Variables, Types and Operators`,urlPath:`/blog/essentials/java-variables-types-and-operators/`},{title:`Java Concurrency Basics: Threads, Executors and Virtual Threads`,urlPath:`/blog/essentials/java-concurrency-basics/`},{title:`JavaScript Basics: Variables, Functions, Arrays and Objects`,urlPath:`/blog/essentials/javascript-basics/`},{title:`JDBC and JPA Basics: How Java Talks to a Database`,urlPath:`/blog/essentials/jdbc-and-jpa-basics/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,urlPath:`/blog/essentials/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,urlPath:`/blog/essentials/load-balancers-explained/`},{title:`Maven and Gradle Basics for Java Projects`,urlPath:`/blog/essentials/maven-and-gradle-basics/`},{title:`Message Queues and Event Streaming Explained`,urlPath:`/blog/essentials/message-queues-explained/`},{title:`Modern JavaScript for React: Arrow Functions, Destructuring, Spread and Modules`,urlPath:`/blog/essentials/modern-javascript-for-react/`},{title:`Promises and async/await Explained`,urlPath:`/blog/essentials/promises-and-async-await-explained/`},{title:`React Components, JSX and Props Explained`,urlPath:`/blog/essentials/react-components-jsx-and-props/`},{title:`Records, Enums and Sealed Classes in Modern Java`,urlPath:`/blog/essentials/java-records-enums-sealed-classes/`},{title:`Replication and Sharding Explained`,urlPath:`/blog/essentials/replication-and-sharding-explained/`},{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,urlPath:`/blog/essentials/vertical-vs-horizontal-scaling/`},{title:`Securing a Spring Boot API: Authentication Basics`,urlPath:`/blog/essentials/securing-a-spring-boot-api/`},{title:`SQL vs NoSQL: How to Choose a Database`,urlPath:`/blog/essentials/sql-vs-nosql/`},{title:`State in React: useState and Re-renders`,urlPath:`/blog/essentials/react-state-usestate/`},{title:`Testing React Components with Testing Library`,urlPath:`/blog/essentials/testing-react-components/`},{title:`The CAP Theorem and Consistency Models, Explained`,urlPath:`/blog/essentials/cap-theorem-and-consistency-models/`},{title:`The DOM Explained: Select, Change and Listen`,urlPath:`/blog/essentials/the-dom-explained/`},{title:`TypeScript for React: Props, State and Events`,urlPath:`/blog/essentials/typescript-for-react/`},{title:`useEffect Explained, and When You Don't Need It`,urlPath:`/blog/essentials/react-useeffect-explained/`},{title:`Build a REST API With Spring Boot, Step by Step`,urlPath:`/blog/essentials/build-a-rest-api-with-spring-boot/`},{title:`Java Collections Explained: List, Set, Map and Queue`,urlPath:`/blog/essentials/java-collections-explained/`},{title:`Java Streams and Lambdas Explained With Real Examples`,urlPath:`/blog/essentials/java-streams-and-lambdas-explained/`},{title:`Unit Testing in Java With JUnit: A Beginner's Guide`,urlPath:`/blog/essentials/unit-testing-java-with-junit/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,urlPath:`/blog/essentials/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,urlPath:`/blog/essentials/rest-api-design-best-practices/`},{title:`SQL Joins Explained With One Small Example`,urlPath:`/blog/essentials/sql-joins-explained/`},{title:`The JavaScript Event Loop, Explained`,urlPath:`/blog/essentials/javascript-event-loop-explained/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,urlPath:`/blog/essentials/cors-explained/`},{title:`Git Merge vs Rebase, Explained`,urlPath:`/blog/essentials/git-merge-vs-rebase/`},{title:`Backlinks Explained for Developers`,urlPath:`/blog/essentials/backlinks-explained/`},{title:`ROW_NUMBER in SQL, Explained with Examples`,urlPath:`/blog/essentials/row-number-in-sql/`},{title:`Claude Certified Associate (Foundations): A Study Guide`,urlPath:`/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Delete Old Documents and Keep Only the Latest per Type`,urlPath:`/blog/essentials/delete-old-documents-keep-latest-per-type/`},{title:`A Modern CSS Reset, Explained Line by Line`,urlPath:`/blog/essentials/modern-css-reset/`},{title:`What Happens When You Type a URL and Press Enter`,urlPath:`/blog/essentials/what-happens-when-you-type-a-url/`},{title:`How to Read a Stack Trace Without Panicking`,urlPath:`/blog/essentials/how-to-read-a-stack-trace/`},{title:`How to Undo Almost Anything in Git`,urlPath:`/blog/essentials/how-to-undo-almost-anything-in-git/`},{title:`Big O Notation Explained, With Examples`,urlPath:`/blog/essentials/big-o-notation-explained/`},{title:`12 Practical Web Projects to Master HTML, CSS & JavaScript`,urlPath:`/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`}],learningPaths:[{slug:`system-design`,name:`System Design`,href:`/blog/essentials/cap-theorem-and-consistency-models/`,stepNumber:15,stepCount:22,stageNumber:4,stageTitle:`Consistency and reliability`,previous:{href:`/learning-paths/system-design/rate-limiter/`,title:`Design a Rate Limiter for an API`},next:{href:`/learning-paths/system-design/prevent-overselling/`,title:`Sell the Last Ticket Only Once`}}]})})}));