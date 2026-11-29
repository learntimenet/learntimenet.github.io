import{t as e,x as t}from"./LoaderHider-L7Y7xzIG.js";import{a as n,i as r}from"./storageKey-C1Q5HhOi.js";import{t as i}from"./BlogArticlePage-DKS5L2C1.js";var a=n(),o=t(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(e,{children:(0,s.jsx)(i,{article:{title:`CSS Basics: Selectors, the Box Model and Units`,description:`How CSS chooses which styles apply and how big things are. Selectors, the cascade and specificity, the box model with padding, border and margin, box-sizing, display, and when to use px, rem, % and viewport units.`,date:`2026-11-24`,urlPath:`/blog/essentials/css-basics/`,html:`<p>CSS decides how a page looks: colors, sizes, spacing and layout. Most CSS confusion comes from two questions: <strong>which rule wins</strong>, and <strong>how big is this box</strong>. Answer those, and the rest is looking up properties.</p>
<h2 id="a-rule">A Rule</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">.card</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  padding</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">16</span><span style="color:#CF222E;--shiki-dark:#FF7B72">px</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  border</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#CF222E;--shiki-dark:#FF7B72">px</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> solid</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> #ddd</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  border-radius</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">8</span><span style="color:#CF222E;--shiki-dark:#FF7B72">px</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>A rule is a <strong>selector</strong> (<code>.card</code>), then <strong>declarations</strong>: a property and a value. Add CSS in a <code>.css</code> file linked from the page&#39;s head with <code>&lt;link rel=&quot;stylesheet&quot; href=&quot;styles.css&quot; /&gt;</code>.</p>
<h2 id="selectors">Selectors</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Selector</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>p</code></td>
<td>Every <code>p</code> element</td>
</tr>
<tr>
<td><code>.card</code></td>
<td>Elements with <code>class=&quot;card&quot;</code></td>
</tr>
<tr>
<td><code>#header</code></td>
<td>The element with <code>id=&quot;header&quot;</code></td>
</tr>
<tr>
<td><code>.card p</code></td>
<td><code>p</code> anywhere inside a <code>.card</code></td>
</tr>
<tr>
<td><code>.card &gt; p</code></td>
<td><code>p</code> directly inside a <code>.card</code></td>
</tr>
<tr>
<td><code>a:hover</code></td>
<td>A link under the mouse</td>
</tr>
<tr>
<td><code>input:focus</code></td>
<td>The input with keyboard focus</td>
</tr>
<tr>
<td><code>li:first-child</code></td>
<td>The first <code>li</code> of its list</td>
</tr>
<tr>
<td><code>[type=&quot;email&quot;]</code></td>
<td>Elements with that attribute value</td>
</tr>
</tbody></table>
</div>
<p>Style with <strong>classes</strong> in almost all cases. They&#39;re reusable and have a moderate weight, which keeps the next topic simple.</p>
<h2 id="the-cascade-which-rule-wins">The Cascade: Which Rule Wins?</h2>
<p>When several rules set the same property on the same element, the browser picks one:</p>
<ol>
<li><strong>Specificity:</strong> the more specific selector wins. Roughly, an ID beats classes, and classes beat element names.</li>
<li><strong>Order:</strong> with equal specificity, the rule written <strong>later</strong> wins.</li>
</ol>
<div data-table-scroll><table>
<thead>
<tr>
<th>Selector</th>
<th>Weight (IDs, classes, elements)</th>
</tr>
</thead>
<tbody><tr>
<td><code>p</code></td>
<td>0, 0, 1</td>
</tr>
<tr>
<td><code>.card p</code></td>
<td>0, 1, 1</td>
</tr>
<tr>
<td><code>.card .title</code></td>
<td>0, 2, 0</td>
</tr>
<tr>
<td><code>#main .title</code></td>
<td>1, 1, 0</td>
</tr>
</tbody></table>
</div>
<p>So <code>.card .title { color: red }</code> beats <code>.title { color: blue }</code>, wherever they are in the file.</p>
<p>Avoid IDs for styling and <code>!important</code>: both win so strongly that you need even stronger rules to override them later. Keep selectors short and flat.</p>
<h3 id="inheritance">Inheritance</h3>
<p>Some properties, mostly text ones like <code>color</code>, <code>font-family</code> and <code>line-height</code>, are <strong>inherited</strong> by children. Set them once on <code>body</code>, and everything follows. Box properties like <code>padding</code> and <code>border</code> aren&#39;t inherited.</p>
<h2 id="the-box-model">The Box Model</h2>
<p>Every element is a box made of four layers:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>┌───────────── margin ─────────────┐</span></span>
<span class="line"><span>│ ┌────────── border ────────────┐ │</span></span>
<span class="line"><span>│ │ ┌──────── padding ─────────┐ │ │</span></span>
<span class="line"><span>│ │ │        content           │ │ │</span></span>
<span class="line"><span>│ │ └──────────────────────────┘ │ │</span></span>
<span class="line"><span>│ └──────────────────────────────┘ │</span></span>
<span class="line"><span>└──────────────────────────────────┘</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><ul>
<li><strong>content:</strong> the text or image.</li>
<li><strong>padding:</strong> space inside the border, with the background color.</li>
<li><strong>border:</strong> the line around it.</li>
<li><strong>margin:</strong> space outside, between this box and others.</li>
</ul>
<h3 id="box-sizing-border-box">box-sizing: border-box</h3>
<p>By default, <code>width</code> sets only the <strong>content</strong>. A box with <code>width: 300px</code>, <code>padding: 20px</code> and a 1px border is really 342px wide. That&#39;s rarely what you want, so almost every project starts with:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">*</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">*</span><span style="color:#0550AE;--shiki-dark:#79C0FF">::before</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">*</span><span style="color:#0550AE;--shiki-dark:#79C0FF">::after</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  box-sizing</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">border-box</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>Now <code>width: 300px</code> means the whole box, padding and border included.</p>
<h3 id="margin-collapse">Margin Collapse</h3>
<p>The vertical margins of two blocks one above the other <strong>collapse</strong>: a 20px bottom margin meeting a 30px top margin gives 30px, not 50px. It surprises everyone once. Flexbox and grid gaps don&#39;t collapse, which is one reason to prefer <code>gap</code> for spacing.</p>
<h2 id="display">display</h2>
<ul>
<li><code>block</code>: takes the full width and starts on a new line, like <code>div</code>, <code>p</code> and <code>h1</code>.</li>
<li><code>inline</code>: flows inside text, like <code>a</code>, <code>strong</code> and <code>span</code>. Width, height and vertical margins don&#39;t apply.</li>
<li><code>inline-block</code>: flows inline, but accepts width, height and padding.</li>
<li><code>flex</code> and <code>grid</code>: turn the element into a layout container for its children. That&#39;s how most layouts are built today; practice them in the <a href="/playgrounds/css-layout/">Flexbox &amp; Grid Playground</a>.</li>
<li><code>none</code>: hides the element completely.</li>
</ul>
<h2 id="units">Units</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Unit</th>
<th>Relative to</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td><code>px</code></td>
<td>Nothing (fixed)</td>
<td>Borders, small details</td>
</tr>
<tr>
<td><code>rem</code></td>
<td>The root font size (often 16px)</td>
<td>Font sizes, spacing</td>
</tr>
<tr>
<td><code>em</code></td>
<td>The element&#39;s own font size</td>
<td>Spacing that grows with the text</td>
</tr>
<tr>
<td><code>%</code></td>
<td>The parent&#39;s size</td>
<td>Fluid widths</td>
</tr>
<tr>
<td><code>vw</code> / <code>vh</code></td>
<td>1% of the viewport&#39;s width / height</td>
<td>Full-screen sections</td>
</tr>
<tr>
<td><code>fr</code></td>
<td>Free space in a grid</td>
<td>Grid columns</td>
</tr>
</tbody></table>
</div>
<p>Prefer <code>rem</code> for font sizes: if a user sets a larger default font in their browser, your whole page scales with it. <code>1.5rem</code> is 24px with the default settings. For responsive font sizes, <code>clamp(1rem, 2.5vw, 1.5rem)</code> grows with the screen between a minimum and a maximum.</p>
<h2 id="colors">Colors</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">color: #1f2937;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">color: rgb(31 41 55);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">color: rgb(31 41 55 / 50%); </span><span style="color:#6E7781;--shiki-dark:#8B949E">/* half transparent */</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>Keep enough contrast between text and background: at least 4.5 to 1 for normal text, so it stays readable for everyone.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A rule is a selector plus declarations; style mostly with classes.</li>
<li>The more specific selector wins, and with equal specificity the later one; avoid IDs and <code>!important</code>.</li>
<li>Every box is content, padding, border and margin; use <code>box-sizing: border-box</code>.</li>
<li><code>display</code> decides how a box flows; use flexbox and grid for layouts.</li>
<li>Use <code>rem</code> for text and spacing, <code>%</code> and <code>fr</code> for fluid layouts, <code>px</code> for small details.</li>
</ol>
`,headings:[{id:`a-rule`,text:`A Rule`},{id:`selectors`,text:`Selectors`},{id:`the-cascade-which-rule-wins`,text:`The Cascade: Which Rule Wins?`},{id:`the-box-model`,text:`The Box Model`},{id:`display`,text:`display`},{id:`units`,text:`Units`},{id:`colors`,text:`Colors`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Database Indexes Explained`,description:`Why a query on a million rows takes seconds without an index and milliseconds with one. How B-tree indexes work, composite indexes and column order, covering indexes, and what indexes cost on writes.`,date:`2026-11-24`,urlPath:`/blog/essentials/database-indexes-explained/`},{title:`Dependency Injection in Spring, Explained`,description:`Why Spring creates your objects for you. Dependency injection and the container, beans with @Component and @Service, constructor injection, @Bean methods, choosing between implementations with @Primary and @Qualifier, scopes, and testing without Spring.`,date:`2026-11-24`,urlPath:`/blog/essentials/spring-dependency-injection-explained/`},{title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,description:`How Java reports errors, and how to handle them well. try, catch and finally, checked vs unchecked exceptions, try-with-resources to always close files and connections, custom exceptions, wrapping causes, and the mistakes to avoid.`,date:`2026-11-24`,urlPath:`/blog/essentials/java-exceptions-explained/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,description:`Load data from an API in React the right way. A fetch in useEffect with loading and error states, checking response.ok, aborting stale requests to avoid race conditions, a reusable hook, and when to use a library like TanStack Query.`,date:`2026-11-24`,urlPath:`/blog/essentials/fetching-data-in-react/`}],relatedPages:[{title:`CSS Quiz`,description:`Test your CSS: the box model, specificity, flexbox, grid, positioning, units and the cascade, with the questions that come up in front-end interviews.`,urlPath:`/quiz/css/`},{title:`Flexbox & Grid Playground`,description:`Learn CSS flexbox and grid by doing: change justify-content, align-items, flex-grow, grid-template-columns and more, watch the boxes move live, copy the CSS, and solve layout exercises.`,urlPath:`/playgrounds/css-layout/`},{title:`A Modern CSS Reset, Explained Line by Line`,description:`Browsers style pages before you write a single rule. Learn what a modern CSS reset fixes, why each line is there, and copy a short reset you can drop into any project.`,urlPath:`/blog/essentials/modern-css-reset/`}]},sectionPosts:[{title:`Angular Signals Explained: signal, computed, effect and More`,urlPath:`/blog/essentials/angular-signals-explained/`},{title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,urlPath:`/blog/essentials/dockerize-a-spring-boot-app/`},{title:`Java Virtual Threads Explained: When and How to Use Them`,urlPath:`/blog/essentials/java-virtual-threads-explained/`},{title:`useMemo vs useCallback in React: When You Actually Need Them`,urlPath:`/blog/essentials/usememo-vs-usecallback/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,urlPath:`/blog/essentials/web-push-notifications-explained/`},{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`},{title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,urlPath:`/blog/essentials/uber-agent-skills-evals/`},{title:`nginx2root: What the New nginx Flaws Teach About Protecting Your Origin`,urlPath:`/blog/essentials/cloudflare-nginx2root/`},{title:`Should You Scale PostgreSQL Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-postgresql-vertically-or-horizontally/`},{title:`How to Publish Your First Expo App on the Google Play Store`,urlPath:`/blog/essentials/publish-expo-app-google-play/`},{title:`LEAD and LAG in SQL, Explained with Examples`,urlPath:`/blog/essentials/lead-and-lag-in-sql/`},{title:`Should You Scale Your Database Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-database-vertically-or-horizontally/`},{title:`Classes and Objects in Java`,urlPath:`/blog/essentials/java-classes-and-objects/`},{title:`Control Flow in Java: if, switch and Loops`,urlPath:`/blog/essentials/java-control-flow-if-switch-loops/`},{title:`CSS Basics: Selectors, the Box Model and Units`,urlPath:`/blog/essentials/css-basics/`},{title:`Database Indexes Explained`,urlPath:`/blog/essentials/database-indexes-explained/`},{title:`Dependency Injection in Spring, Explained`,urlPath:`/blog/essentials/spring-dependency-injection-explained/`},{title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,urlPath:`/blog/essentials/java-exceptions-explained/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,urlPath:`/blog/essentials/fetching-data-in-react/`},{title:`Forms in React: Controlled Inputs and Validation`,urlPath:`/blog/essentials/forms-in-react/`},{title:`How to Approach a System Design Interview`,urlPath:`/blog/essentials/how-to-approach-a-system-design-interview/`},{title:`HTML Basics: Elements, Forms and Accessibility`,urlPath:`/blog/essentials/html-basics/`},{title:`Inheritance, Interfaces and Polymorphism in Java`,urlPath:`/blog/essentials/java-inheritance-interfaces-polymorphism/`},{title:`Java Basics: Variables, Types and Operators`,urlPath:`/blog/essentials/java-variables-types-and-operators/`},{title:`Java Concurrency Basics: Threads, Executors and Virtual Threads`,urlPath:`/blog/essentials/java-concurrency-basics/`},{title:`JavaScript Basics: Variables, Functions, Arrays and Objects`,urlPath:`/blog/essentials/javascript-basics/`},{title:`JDBC and JPA Basics: How Java Talks to a Database`,urlPath:`/blog/essentials/jdbc-and-jpa-basics/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,urlPath:`/blog/essentials/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,urlPath:`/blog/essentials/load-balancers-explained/`},{title:`Maven and Gradle Basics for Java Projects`,urlPath:`/blog/essentials/maven-and-gradle-basics/`},{title:`Message Queues and Event Streaming Explained`,urlPath:`/blog/essentials/message-queues-explained/`},{title:`Modern JavaScript for React: Arrow Functions, Destructuring, Spread and Modules`,urlPath:`/blog/essentials/modern-javascript-for-react/`},{title:`Promises and async/await Explained`,urlPath:`/blog/essentials/promises-and-async-await-explained/`},{title:`React Components, JSX and Props Explained`,urlPath:`/blog/essentials/react-components-jsx-and-props/`},{title:`Records, Enums and Sealed Classes in Modern Java`,urlPath:`/blog/essentials/java-records-enums-sealed-classes/`},{title:`Replication and Sharding Explained`,urlPath:`/blog/essentials/replication-and-sharding-explained/`},{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,urlPath:`/blog/essentials/vertical-vs-horizontal-scaling/`},{title:`Securing a Spring Boot API: Authentication Basics`,urlPath:`/blog/essentials/securing-a-spring-boot-api/`},{title:`SQL vs NoSQL: How to Choose a Database`,urlPath:`/blog/essentials/sql-vs-nosql/`},{title:`State in React: useState and Re-renders`,urlPath:`/blog/essentials/react-state-usestate/`},{title:`Testing React Components with Testing Library`,urlPath:`/blog/essentials/testing-react-components/`},{title:`The CAP Theorem and Consistency Models, Explained`,urlPath:`/blog/essentials/cap-theorem-and-consistency-models/`},{title:`The DOM Explained: Select, Change and Listen`,urlPath:`/blog/essentials/the-dom-explained/`},{title:`TypeScript for React: Props, State and Events`,urlPath:`/blog/essentials/typescript-for-react/`},{title:`useEffect Explained, and When You Don't Need It`,urlPath:`/blog/essentials/react-useeffect-explained/`},{title:`Build a REST API With Spring Boot, Step by Step`,urlPath:`/blog/essentials/build-a-rest-api-with-spring-boot/`},{title:`Java Collections Explained: List, Set, Map and Queue`,urlPath:`/blog/essentials/java-collections-explained/`},{title:`Java Streams and Lambdas Explained With Real Examples`,urlPath:`/blog/essentials/java-streams-and-lambdas-explained/`},{title:`Unit Testing in Java With JUnit: A Beginner's Guide`,urlPath:`/blog/essentials/unit-testing-java-with-junit/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,urlPath:`/blog/essentials/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,urlPath:`/blog/essentials/rest-api-design-best-practices/`},{title:`SQL Joins Explained With One Small Example`,urlPath:`/blog/essentials/sql-joins-explained/`},{title:`The JavaScript Event Loop, Explained`,urlPath:`/blog/essentials/javascript-event-loop-explained/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,urlPath:`/blog/essentials/cors-explained/`},{title:`Git Merge vs Rebase, Explained`,urlPath:`/blog/essentials/git-merge-vs-rebase/`},{title:`Backlinks Explained for Developers`,urlPath:`/blog/essentials/backlinks-explained/`},{title:`ROW_NUMBER in SQL, Explained with Examples`,urlPath:`/blog/essentials/row-number-in-sql/`},{title:`Claude Certified Associate (Foundations): A Study Guide`,urlPath:`/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Delete Old Documents and Keep Only the Latest per Type`,urlPath:`/blog/essentials/delete-old-documents-keep-latest-per-type/`},{title:`A Modern CSS Reset, Explained Line by Line`,urlPath:`/blog/essentials/modern-css-reset/`},{title:`What Happens When You Type a URL and Press Enter`,urlPath:`/blog/essentials/what-happens-when-you-type-a-url/`},{title:`How to Read a Stack Trace Without Panicking`,urlPath:`/blog/essentials/how-to-read-a-stack-trace/`},{title:`How to Undo Almost Anything in Git`,urlPath:`/blog/essentials/how-to-undo-almost-anything-in-git/`},{title:`Big O Notation Explained, With Examples`,urlPath:`/blog/essentials/big-o-notation-explained/`},{title:`12 Practical Web Projects to Master HTML, CSS & JavaScript`,urlPath:`/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`}],learningPaths:[{slug:`react`,name:`React`,href:`/blog/essentials/css-basics/`,stepNumber:2,stepCount:26,stageNumber:1,stageTitle:`HTML and CSS`,previous:{href:`/learning-paths/react/html-basics/`,title:`HTML Basics: Elements, Forms and Accessibility`},next:{href:`/learning-paths/react/css-layout-playground/`,title:`Flexbox & Grid Playground`}}]})})}));