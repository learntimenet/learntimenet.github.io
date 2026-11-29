import{t as e,x as t}from"./LoaderHider-L7Y7xzIG.js";import{a as n,i as r}from"./storageKey-C1Q5HhOi.js";import{t as i}from"./BlogArticlePage-DKS5L2C1.js";var a=n(),o=t(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(e,{children:(0,s.jsx)(i,{article:{title:`REST API Design: 10 Rules That Age Well`,description:`Resource names, HTTP methods, status codes, errors, pagination, filtering, versioning and idempotency. Ten practical rules for APIs that clients find easy to use and you find easy to change.`,date:`2026-11-21`,urlPath:`/blog/essentials/rest-api-design-best-practices/`,html:`<p>An API is a promise: once clients depend on it, every change can break someone. These ten rules keep APIs predictable for the people who call them, and leave you room to change them later.</p>
<h2 id="1-name-resources-with-plural-nouns">1. Name Resources With Plural Nouns</h2>
<p>URLs name things; HTTP methods say what to do with them.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET    /orders          list orders</span></span>
<span class="line"><span>POST   /orders          create an order</span></span>
<span class="line"><span>GET    /orders/42       read order 42</span></span>
<span class="line"><span>PATCH  /orders/42       change part of order 42</span></span>
<span class="line"><span>DELETE /orders/42       delete order 42</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>Avoid verbs in paths like <code>/getOrders</code> or <code>/createOrder</code>. Nest only to show ownership, and only one level deep: <code>/customers/7/orders</code> is clear, <code>/customers/7/orders/42/items/3/notes</code> is not.</p>
<h2 id="2-use-the-methods-for-what-they-mean">2. Use the Methods for What They Mean</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Method</th>
<th>Use</th>
<th>Safe</th>
<th>Idempotent</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET</code></td>
<td>Read</td>
<td>Yes</td>
<td>Yes</td>
</tr>
<tr>
<td><code>POST</code></td>
<td>Create, or run an action</td>
<td>No</td>
<td>No</td>
</tr>
<tr>
<td><code>PUT</code></td>
<td>Replace a whole resource</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td><code>PATCH</code></td>
<td>Change some fields</td>
<td>No</td>
<td>Not necessarily</td>
</tr>
<tr>
<td><code>DELETE</code></td>
<td>Remove</td>
<td>No</td>
<td>Yes</td>
</tr>
</tbody></table>
</div>
<p><em>Safe</em> means it changes nothing; <em>idempotent</em> means doing it twice has the same effect as once. A <code>GET</code> must never change data: crawlers, prefetching and caches call it freely.</p>
<p>For actions that don&#39;t fit, like cancelling an order, a sub-resource reads well: <code>POST /orders/42/cancellation</code>.</p>
<h2 id="3-return-honest-status-codes">3. Return Honest Status Codes</h2>
<p>Clients and monitoring tools rely on them. The ones you need most:</p>
<ul>
<li><code>200 OK</code>, <code>201 Created</code> (with a <code>Location</code> header), <code>204 No Content</code>.</li>
<li><code>400 Bad Request</code> for malformed input, <code>422 Unprocessable Content</code> for valid JSON that breaks rules.</li>
<li><code>401 Unauthorized</code> when not logged in, <code>403 Forbidden</code> when logged in but not allowed.</li>
<li><code>404 Not Found</code>, <code>409 Conflict</code> for a state clash, like a duplicate email.</li>
<li><code>429 Too Many Requests</code>, with <code>Retry-After</code>.</li>
<li><code>500</code> for your bugs, <code>503</code> when temporarily down.</li>
</ul>
<p>Never answer <code>200</code> with <code>{&quot;error&quot;: &quot;...&quot;}</code> in the body: every client then has to read the body to know whether it worked. The <a href="/tools/http-status-codes/">HTTP status codes reference</a> explains each one.</p>
<h2 id="4-use-one-error-format-everywhere">4. Use One Error Format Everywhere</h2>
<p>Pick a shape and use it for every error, so clients write the handling once:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "type"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"validation_error"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Some fields are invalid."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "errors"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    { </span><span style="color:#116329;--shiki-dark:#7EE787">"field"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"email"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Must be a valid email address."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    { </span><span style="color:#116329;--shiki-dark:#7EE787">"field"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"quantity"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#116329;--shiki-dark:#7EE787">"message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Must be at least 1."</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  ],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "requestId"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"req_8f2a"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>A stable <code>type</code> lets code react; <code>message</code> is for people; a <code>requestId</code> lets support find the logs. The standard RFC 9457 &quot;problem details&quot; format is a good starting point.</p>
<h2 id="5-paginate-every-list">5. Paginate Every List</h2>
<p>A list that&#39;s small today grows. Return pages from day one:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET /orders?limit=50&#x26;cursor=eyJpZCI6MTA0fQ</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">{</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "data"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [ </span><span style="color:#82071E;--shiki-light-font-style:italic;--shiki-dark:#FFA198;--shiki-dark-font-style:italic">...</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ],</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  "nextCursor"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"eyJpZCI6MTU0fQ"</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p><strong>Cursor pagination</strong> (start after the last item seen) stays fast on huge tables and doesn&#39;t skip or repeat items when new rows arrive. <strong>Offset pagination</strong> (<code>?page=3</code>) is simpler and allows jumping to a page, but slows down deep into large tables. Cap <code>limit</code>, so no one asks for a million rows.</p>
<h2 id="6-filter-sort-and-select-with-query-parameters">6. Filter, Sort and Select With Query Parameters</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET /orders?status=paid&#x26;created_after=2026-01-01&#x26;sort=-created_at&#x26;fields=id,total</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>Use the same names across the whole API. A minus sign for descending order and a <code>fields</code> parameter for smaller responses are common conventions.</p>
<h2 id="7-make-retries-safe-with-idempotency-keys">7. Make Retries Safe With Idempotency Keys</h2>
<p>Networks fail, and clients retry. Retrying a <code>POST /payments</code> after a timeout must not charge twice. Let clients send a key:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /payments</span></span>
<span class="line"><span>Idempotency-Key: 6c1a2e9b-3f4d-4a7e-9a51-0e2c8b7d4f10</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>The server stores the result under that key and returns the same response for a repeat, without doing the work again. It matters for anything that creates or moves something valuable.</p>
<h2 id="8-version-from-the-start">8. Version From the Start</h2>
<p>Breaking changes will come. Put a version in the path, <code>/v1/orders</code>, or in a header. Then:</p>
<ul>
<li><strong>Additive changes</strong>, like a new optional field or a new endpoint, don&#39;t need a new version.</li>
<li><strong>Breaking changes</strong>, like removing or renaming a field or changing its type, do.</li>
<li>Announce deprecations early and give clients months to move.</li>
</ul>
<p>Clients should ignore fields they don&#39;t know, so you can add fields freely.</p>
<h2 id="9-be-consistent-in-the-small-things">9. Be Consistent in the Small Things</h2>
<p>Inconsistency costs clients more than any single choice:</p>
<ul>
<li>One naming style for JSON fields: <code>camelCase</code> or <code>snake_case</code>, not both.</li>
<li>Dates in ISO 8601 with a time zone: <code>2026-11-21T09:30:00Z</code>.</li>
<li>Money as an integer in the smallest unit, plus a currency: <code>{&quot;amount&quot;: 1999, &quot;currency&quot;: &quot;EUR&quot;}</code>. Floats round badly.</li>
<li>IDs as strings, so they can change format later.</li>
</ul>
<h2 id="10-secure-and-document-it">10. Secure and Document It</h2>
<ul>
<li>HTTPS only, with authentication on every endpoint except the ones meant to be public.</li>
<li>Check permissions per resource: being logged in doesn&#39;t mean you may read order 42.</li>
<li>Rate limit, and validate every input.</li>
<li>Publish an OpenAPI description, with examples of real requests and responses. If an example is hard to write, the endpoint is probably hard to use.</li>
</ul>
<h2 id="the-rules-in-short">The Rules in Short</h2>
<ol>
<li>Plural nouns for resources, methods for actions.</li>
<li>Methods with their real meaning; <code>GET</code> never changes data.</li>
<li>Honest status codes, never <code>200</code> with an error.</li>
<li>One error format, with a type, a message and a request ID.</li>
<li>Paginate every list, preferably with cursors.</li>
<li>Filtering, sorting and fields through query parameters.</li>
<li>Idempotency keys for anything that mustn&#39;t happen twice.</li>
<li>A version from day one; additive changes don&#39;t need a new one.</li>
<li>Consistent names, dates, money and IDs.</li>
<li>HTTPS, permissions per resource, rate limits and real documentation.</li>
</ol>
`,headings:[{id:`1-name-resources-with-plural-nouns`,text:`1. Name Resources With Plural Nouns`},{id:`2-use-the-methods-for-what-they-mean`,text:`2. Use the Methods for What They Mean`},{id:`3-return-honest-status-codes`,text:`3. Return Honest Status Codes`},{id:`4-use-one-error-format-everywhere`,text:`4. Use One Error Format Everywhere`},{id:`5-paginate-every-list`,text:`5. Paginate Every List`},{id:`6-filter-sort-and-select-with-query-parameters`,text:`6. Filter, Sort and Select With Query Parameters`},{id:`7-make-retries-safe-with-idempotency-keys`,text:`7. Make Retries Safe With Idempotency Keys`},{id:`8-version-from-the-start`,text:`8. Version From the Start`},{id:`9-be-consistent-in-the-small-things`,text:`9. Be Consistent in the Small Things`},{id:`10-secure-and-document-it`,text:`10. Secure and Document It`},{id:`the-rules-in-short`,text:`The Rules in Short`}],parents:[],related:[{title:`SQL Joins Explained With One Small Example`,description:`INNER, LEFT, RIGHT, FULL and CROSS joins, plus self joins and anti joins, all on the same two tiny tables, so you can see exactly which rows each one returns.`,date:`2026-11-21`,urlPath:`/blog/essentials/sql-joins-explained/`},{title:`The JavaScript Event Loop, Explained`,description:`Why setTimeout(fn, 0) doesn't run right away, why promises run before timers, and how one thread handles clicks, network calls and rendering. With examples you can predict line by line.`,date:`2026-11-21`,urlPath:`/blog/essentials/javascript-event-loop-explained/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,description:`What the same-origin policy protects, what CORS headers the server must send, when the browser sends a preflight OPTIONS request, how credentials change the rules, and how to fix the most common CORS errors.`,date:`2026-11-20`,urlPath:`/blog/essentials/cors-explained/`},{title:`Git Merge vs Rebase, Explained`,description:`Merge and rebase both bring the changes of one branch into another, but they leave a different history. See what each one does to your commits, when to use which, and the one rule that keeps rebase safe.`,date:`2026-11-20`,urlPath:`/blog/essentials/git-merge-vs-rebase/`}],relatedPages:[{title:`HTTP Status Codes`,description:`Look up any HTTP status code, from 100 to 505: what it means, when to use it, and the ones people mix up, like 401 vs 403 or 400 vs 422. Search by number or word.`,urlPath:`/tools/http-status-codes/`},{title:`JSON Formatter`,description:`Format, validate and minify JSON online for free. See the line and column of any error, pick the indentation and sort keys. Runs in your browser.`,urlPath:`/tools/json-formatter/`},{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`}]},sectionPosts:[{title:`Angular Signals Explained: signal, computed, effect and More`,urlPath:`/blog/essentials/angular-signals-explained/`},{title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,urlPath:`/blog/essentials/dockerize-a-spring-boot-app/`},{title:`Java Virtual Threads Explained: When and How to Use Them`,urlPath:`/blog/essentials/java-virtual-threads-explained/`},{title:`useMemo vs useCallback in React: When You Actually Need Them`,urlPath:`/blog/essentials/usememo-vs-usecallback/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,urlPath:`/blog/essentials/web-push-notifications-explained/`},{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`},{title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,urlPath:`/blog/essentials/uber-agent-skills-evals/`},{title:`nginx2root: What the New nginx Flaws Teach About Protecting Your Origin`,urlPath:`/blog/essentials/cloudflare-nginx2root/`},{title:`Should You Scale PostgreSQL Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-postgresql-vertically-or-horizontally/`},{title:`How to Publish Your First Expo App on the Google Play Store`,urlPath:`/blog/essentials/publish-expo-app-google-play/`},{title:`LEAD and LAG in SQL, Explained with Examples`,urlPath:`/blog/essentials/lead-and-lag-in-sql/`},{title:`Should You Scale Your Database Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-database-vertically-or-horizontally/`},{title:`Classes and Objects in Java`,urlPath:`/blog/essentials/java-classes-and-objects/`},{title:`Control Flow in Java: if, switch and Loops`,urlPath:`/blog/essentials/java-control-flow-if-switch-loops/`},{title:`CSS Basics: Selectors, the Box Model and Units`,urlPath:`/blog/essentials/css-basics/`},{title:`Database Indexes Explained`,urlPath:`/blog/essentials/database-indexes-explained/`},{title:`Dependency Injection in Spring, Explained`,urlPath:`/blog/essentials/spring-dependency-injection-explained/`},{title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,urlPath:`/blog/essentials/java-exceptions-explained/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,urlPath:`/blog/essentials/fetching-data-in-react/`},{title:`Forms in React: Controlled Inputs and Validation`,urlPath:`/blog/essentials/forms-in-react/`},{title:`How to Approach a System Design Interview`,urlPath:`/blog/essentials/how-to-approach-a-system-design-interview/`},{title:`HTML Basics: Elements, Forms and Accessibility`,urlPath:`/blog/essentials/html-basics/`},{title:`Inheritance, Interfaces and Polymorphism in Java`,urlPath:`/blog/essentials/java-inheritance-interfaces-polymorphism/`},{title:`Java Basics: Variables, Types and Operators`,urlPath:`/blog/essentials/java-variables-types-and-operators/`},{title:`Java Concurrency Basics: Threads, Executors and Virtual Threads`,urlPath:`/blog/essentials/java-concurrency-basics/`},{title:`JavaScript Basics: Variables, Functions, Arrays and Objects`,urlPath:`/blog/essentials/javascript-basics/`},{title:`JDBC and JPA Basics: How Java Talks to a Database`,urlPath:`/blog/essentials/jdbc-and-jpa-basics/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,urlPath:`/blog/essentials/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,urlPath:`/blog/essentials/load-balancers-explained/`},{title:`Maven and Gradle Basics for Java Projects`,urlPath:`/blog/essentials/maven-and-gradle-basics/`},{title:`Message Queues and Event Streaming Explained`,urlPath:`/blog/essentials/message-queues-explained/`},{title:`Modern JavaScript for React: Arrow Functions, Destructuring, Spread and Modules`,urlPath:`/blog/essentials/modern-javascript-for-react/`},{title:`Promises and async/await Explained`,urlPath:`/blog/essentials/promises-and-async-await-explained/`},{title:`React Components, JSX and Props Explained`,urlPath:`/blog/essentials/react-components-jsx-and-props/`},{title:`Records, Enums and Sealed Classes in Modern Java`,urlPath:`/blog/essentials/java-records-enums-sealed-classes/`},{title:`Replication and Sharding Explained`,urlPath:`/blog/essentials/replication-and-sharding-explained/`},{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,urlPath:`/blog/essentials/vertical-vs-horizontal-scaling/`},{title:`Securing a Spring Boot API: Authentication Basics`,urlPath:`/blog/essentials/securing-a-spring-boot-api/`},{title:`SQL vs NoSQL: How to Choose a Database`,urlPath:`/blog/essentials/sql-vs-nosql/`},{title:`State in React: useState and Re-renders`,urlPath:`/blog/essentials/react-state-usestate/`},{title:`Testing React Components with Testing Library`,urlPath:`/blog/essentials/testing-react-components/`},{title:`The CAP Theorem and Consistency Models, Explained`,urlPath:`/blog/essentials/cap-theorem-and-consistency-models/`},{title:`The DOM Explained: Select, Change and Listen`,urlPath:`/blog/essentials/the-dom-explained/`},{title:`TypeScript for React: Props, State and Events`,urlPath:`/blog/essentials/typescript-for-react/`},{title:`useEffect Explained, and When You Don't Need It`,urlPath:`/blog/essentials/react-useeffect-explained/`},{title:`Build a REST API With Spring Boot, Step by Step`,urlPath:`/blog/essentials/build-a-rest-api-with-spring-boot/`},{title:`Java Collections Explained: List, Set, Map and Queue`,urlPath:`/blog/essentials/java-collections-explained/`},{title:`Java Streams and Lambdas Explained With Real Examples`,urlPath:`/blog/essentials/java-streams-and-lambdas-explained/`},{title:`Unit Testing in Java With JUnit: A Beginner's Guide`,urlPath:`/blog/essentials/unit-testing-java-with-junit/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,urlPath:`/blog/essentials/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,urlPath:`/blog/essentials/rest-api-design-best-practices/`},{title:`SQL Joins Explained With One Small Example`,urlPath:`/blog/essentials/sql-joins-explained/`},{title:`The JavaScript Event Loop, Explained`,urlPath:`/blog/essentials/javascript-event-loop-explained/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,urlPath:`/blog/essentials/cors-explained/`},{title:`Git Merge vs Rebase, Explained`,urlPath:`/blog/essentials/git-merge-vs-rebase/`},{title:`Backlinks Explained for Developers`,urlPath:`/blog/essentials/backlinks-explained/`},{title:`ROW_NUMBER in SQL, Explained with Examples`,urlPath:`/blog/essentials/row-number-in-sql/`},{title:`Claude Certified Associate (Foundations): A Study Guide`,urlPath:`/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Delete Old Documents and Keep Only the Latest per Type`,urlPath:`/blog/essentials/delete-old-documents-keep-latest-per-type/`},{title:`A Modern CSS Reset, Explained Line by Line`,urlPath:`/blog/essentials/modern-css-reset/`},{title:`What Happens When You Type a URL and Press Enter`,urlPath:`/blog/essentials/what-happens-when-you-type-a-url/`},{title:`How to Read a Stack Trace Without Panicking`,urlPath:`/blog/essentials/how-to-read-a-stack-trace/`},{title:`How to Undo Almost Anything in Git`,urlPath:`/blog/essentials/how-to-undo-almost-anything-in-git/`},{title:`Big O Notation Explained, With Examples`,urlPath:`/blog/essentials/big-o-notation-explained/`},{title:`12 Practical Web Projects to Master HTML, CSS & JavaScript`,urlPath:`/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`}],learningPaths:[{slug:`java`,name:`Java`,href:`/blog/essentials/rest-api-design-best-practices/`,stepNumber:22,stepCount:29,stageNumber:7,stageTitle:`Spring Boot`,previous:{href:`/learning-paths/java/spring-dependency-injection-explained/`,title:`Dependency Injection in Spring, Explained`},next:{href:`/learning-paths/java/build-a-rest-api-with-spring-boot/`,title:`Build a REST API With Spring Boot, Step by Step`}},{slug:`system-design`,name:`System Design`,href:`/blog/essentials/rest-api-design-best-practices/`,stepNumber:4,stepCount:22,stageNumber:1,stageTitle:`Foundations`,previous:{href:`/learning-paths/system-design/vertical-vs-horizontal-scaling/`,title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`},next:{href:`/learning-paths/system-design/sql-vs-nosql/`,title:`SQL vs NoSQL: How to Choose a Database`}}]})})}));