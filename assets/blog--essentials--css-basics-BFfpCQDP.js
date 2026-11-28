import{t as e,v as t}from"./LoaderHider-HNYiB9Mh.js";import{a as n,i as r}from"./storageKey-C9JA5bqP.js";import{t as i}from"./BlogArticlePage-DPzKG2n5.js";var a=n(),o=t(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(e,{children:(0,s.jsx)(i,{article:{title:`CSS Basics: Selectors, the Box Model and Units`,description:`How CSS chooses which styles apply and how big things are. Selectors, the cascade and specificity, the box model with padding, border and margin, box-sizing, display, and when to use px, rem, % and viewport units.`,date:`2026-11-24`,urlPath:`/blog/essentials/css-basics/`,html:`<p>CSS decides how a page looks: colors, sizes, spacing and layout. Most CSS confusion comes from two questions: <strong>which rule wins</strong>, and <strong>how big is this box</strong>. Answer those, and the rest is looking up properties.</p>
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
`,headings:[{id:`a-rule`,text:`A Rule`},{id:`selectors`,text:`Selectors`},{id:`the-cascade-which-rule-wins`,text:`The Cascade: Which Rule Wins?`},{id:`the-box-model`,text:`The Box Model`},{id:`display`,text:`display`},{id:`units`,text:`Units`},{id:`colors`,text:`Colors`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Database Indexes Explained`,description:`Why a query on a million rows takes seconds without an index and milliseconds with one. How B-tree indexes work, composite indexes and column order, covering indexes, and what indexes cost on writes.`,date:`2026-11-24`,urlPath:`/blog/essentials/database-indexes-explained/`},{title:`Dependency Injection in Spring, Explained`,description:`Why Spring creates your objects for you. Dependency injection and the container, beans with @Component and @Service, constructor injection, @Bean methods, choosing between implementations with @Primary and @Qualifier, scopes, and testing without Spring.`,date:`2026-11-24`,urlPath:`/blog/essentials/spring-dependency-injection-explained/`},{title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,description:`How Java reports errors, and how to handle them well. try, catch and finally, checked vs unchecked exceptions, try-with-resources to always close files and connections, custom exceptions, wrapping causes, and the mistakes to avoid.`,date:`2026-11-24`,urlPath:`/blog/essentials/java-exceptions-explained/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,description:`Load data from an API in React the right way. A fetch in useEffect with loading and error states, checking response.ok, aborting stale requests to avoid race conditions, a reusable hook, and when to use a library like TanStack Query.`,date:`2026-11-24`,urlPath:`/blog/essentials/fetching-data-in-react/`}],relatedPages:[{title:`CSS Quiz`,description:`Test your CSS: the box model, specificity, flexbox, grid, positioning, units and the cascade, with the questions that come up in front-end interviews.`,urlPath:`/quiz/css/`},{title:`Flexbox & Grid Playground`,description:`Learn CSS flexbox and grid by doing: change justify-content, align-items, flex-grow, grid-template-columns and more, watch the boxes move live, copy the CSS, and solve layout exercises.`,urlPath:`/playgrounds/css-layout/`},{title:`A Modern CSS Reset, Explained Line by Line`,description:`Browsers style pages before you write a single rule. Learn what a modern CSS reset fixes, why each line is there, and copy a short reset you can drop into any project.`,urlPath:`/blog/essentials/modern-css-reset/`}]},learningPath:{path:{slug:`react`,name:`React`,description:`A step-by-step path to learn React: the HTML, CSS and JavaScript you need first, components, state and hooks, data, TypeScript and testing, then interview practice.`,keywords:`learn react, react roadmap, react learning path, how to learn react, react for beginners, react hooks, react typescript, frontend developer roadmap`,level:`Beginner`,prerequisites:`None. Basic computer skills are enough.`,accentClassName:`bg-sky-500`,stages:[{title:`HTML and CSS`,description:`React builds web pages, so start with what a page is made of: HTML for the content and CSS for the look and layout.`,steps:[{id:`html-basics`,href:`/blog/essentials/html-basics/`,url:`/blog/essentials/html-basics/`,note:`Headings, links, lists, forms and the semantic tags that make a page usable by everyone.`,minutes:45,title:`HTML Basics: Elements, Forms and Accessibility`,kind:`Article`},{id:`css-basics`,href:`/blog/essentials/css-basics/`,url:`/blog/essentials/css-basics/`,note:`How styles are chosen, how boxes are sized, and when to use px, rem or %.`,minutes:45,title:`CSS Basics: Selectors, the Box Model and Units`,kind:`Article`},{id:`css-layout-playground`,href:`/playgrounds/css-layout/`,url:`/learning-paths/react/css-layout-playground/`,note:`Flexbox and grid place almost everything on a React page. Solve the exercises until they feel natural.`,minutes:60,title:`Flexbox & Grid Playground`,kind:`Playground`},{id:`css-quiz`,href:`/quiz/css/`,url:`/learning-paths/react/css-quiz/`,note:`Check selectors, the box model, units and specificity before moving on.`,minutes:15,title:`CSS Quiz`,kind:`Quiz`}]},{title:`JavaScript for React`,description:`React is plain JavaScript. These are the parts you'll use in every component.`,steps:[{id:`javascript-basics`,href:`/blog/essentials/javascript-basics/`,url:`/blog/essentials/javascript-basics/`,note:"The building blocks: `let` and `const`, functions, arrays, objects and their everyday methods.",minutes:90,title:`JavaScript Basics: Variables, Functions, Arrays and Objects`,kind:`Article`},{id:`modern-javascript-for-react`,href:`/blog/essentials/modern-javascript-for-react/`,url:`/blog/essentials/modern-javascript-for-react/`,note:`The syntax you'll see on every line of React code, explained with before and after examples.`,minutes:45,title:`Modern JavaScript for React: Arrow Functions, Destructuring, Spread and Modules`,kind:`Article`},{id:`promises-and-async-await-explained`,href:`/blog/essentials/promises-and-async-await-explained/`,url:`/blog/essentials/promises-and-async-await-explained/`,note:`How to wait for data from an API without freezing the page.`,minutes:30,title:`Promises and async/await Explained`,kind:`Article`},{id:`javascript-event-loop-explained`,href:`/blog/essentials/javascript-event-loop-explained/`,url:`/blog/essentials/javascript-event-loop-explained/`,note:"Why `await` doesn't block, and in which order callbacks run.",minutes:15,title:`The JavaScript Event Loop, Explained`,kind:`Article`},{id:`javascript-quiz`,href:`/quiz/javascript/`,url:`/learning-paths/react/javascript-quiz/`,note:"Find your gaps: closures, `this`, equality and array methods.",minutes:20,title:`JavaScript Quiz`,kind:`Quiz`}]},{title:`The DOM, before React`,description:`Change a page with plain JavaScript once. You'll see exactly which problems React solves for you.`,steps:[{id:`the-dom-explained`,href:`/blog/essentials/the-dom-explained/`,url:`/blog/essentials/the-dom-explained/`,note:`Find elements, change their text and classes, and react to clicks and typing.`,minutes:30,title:`The DOM Explained: Select, Change and Listen`,kind:`Article`},{id:`todo-list-app`,href:`/blog/projects/todo-list-app/`,url:`/blog/projects/todo-list-app/`,note:`Build a to-do list by hand. Notice how much code keeps the page in sync with the data.`,minutes:90,title:`Build a Todo List App with HTML, CSS and JavaScript`,kind:`Project`}]},{title:`React basics`,description:`Components, JSX and props: how a React page is split into small pieces you can reuse.`,steps:[{id:`react-components-jsx-and-props`,href:`/blog/essentials/react-components-jsx-and-props/`,url:`/blog/essentials/react-components-jsx-and-props/`,note:`What JSX turns into, how data flows down through props, and how to split a page into components.`,minutes:30,title:`React Components, JSX and Props Explained`,kind:`Article`},{id:`react-state-usestate`,href:`/blog/essentials/react-state-usestate/`,url:`/blog/essentials/react-state-usestate/`,note:`Why changing a variable doesn't update the screen, and how state does.`,minutes:30,title:`State in React: useState and Re-renders`,kind:`Article`},{id:`thinking-in-react-from-a-design-to-components`,href:`#coming-soon-thinking-in-react-from-a-design-to-components`,url:`/learning-paths/react/thinking-in-react-from-a-design-to-components/`,note:`From a design to components, and where each piece of state belongs.`,minutes:45,title:`Thinking in React: From a Design to Components`,kind:`Coming soon`,comingSoon:!0},{id:`react-quiz`,href:`/quiz/react/`,url:`/learning-paths/react/react-quiz/`,note:`Check that the basics stuck before you move on.`,minutes:20,title:`React Quiz`,kind:`Quiz`}]},{title:`Effects, data and forms`,description:`Real apps load data, handle forms and talk to the outside world. Learn to do it without bugs.`,steps:[{id:`react-useeffect-explained`,href:`/blog/essentials/react-useeffect-explained/`,url:`/blog/essentials/react-useeffect-explained/`,note:`Effects sync React with the outside world. Most bugs come from effects that shouldn't exist.`,minutes:30,title:`useEffect Explained, and When You Don't Need It`,kind:`Article`},{id:`fetching-data-in-react`,href:`/blog/essentials/fetching-data-in-react/`,url:`/blog/essentials/fetching-data-in-react/`,note:`Load data from an API the right way, with loading and error states.`,minutes:30,title:`Fetching Data in React: Loading, Errors and Race Conditions`,kind:`Article`},{id:`forms-in-react`,href:`/blog/essentials/forms-in-react/`,url:`/blog/essentials/forms-in-react/`,note:`Read and check what users type, and show helpful errors.`,minutes:30,title:`Forms in React: Controlled Inputs and Validation`,kind:`Article`},{id:`cors-explained`,href:`/blog/essentials/cors-explained/`,url:`/blog/essentials/cors-explained/`,note:`The error every frontend developer meets the first time they call an API.`,minutes:15,title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,kind:`Article`}]},{title:`TypeScript and tools`,description:`Real projects use TypeScript, a build tool and Git. Learn enough of each to start a project on your own.`,steps:[{id:`typescript-for-react`,href:`/blog/essentials/typescript-for-react/`,url:`/blog/essentials/typescript-for-react/`,note:`Type your components so mistakes show up in the editor, not in production.`,minutes:45,title:`TypeScript for React: Props, State and Events`,kind:`Article`},{id:`typescript`,href:`/blog/cheatsheet/typescript/`,url:`/blog/cheatsheet/typescript/`,note:`Keep it open while you write your first typed components.`,minutes:20,title:`TypeScript Cheat Sheet`,kind:`Cheat sheet`},{id:`create-a-react-app-with-vite`,href:`#coming-soon-create-a-react-app-with-vite`,url:`/learning-paths/react/create-a-react-app-with-vite/`,note:`Start a real project on your computer with Vite, and see what each file it creates is for.`,minutes:30,title:`Create a React App with Vite`,kind:`Coming soon`,comingSoon:!0},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/react/git-playground/`,note:`Commit, branch and merge in a safe practice repository.`,minutes:45,title:`Git Playground`,kind:`Playground`}]},{title:`Testing and the job`,description:`Test your components, then practice the questions React interviews ask.`,steps:[{id:`testing-react-components`,href:`/blog/essentials/testing-react-components/`,url:`/blog/essentials/testing-react-components/`,note:`Test what users see: find elements by role and label, then click and type.`,minutes:45,title:`Testing React Components with Testing Library`,kind:`Article`},{id:`javascript-interview-questions`,href:`/interview/javascript/`,url:`/learning-paths/react/javascript-interview-questions/`,note:`Most React interviews start with JavaScript questions.`,minutes:60,title:`JavaScript interview questions`,kind:`Interview questions`},{id:`senior-react-developer-interview-questions`,href:`/interview/senior-react-developer/`,url:`/learning-paths/react/senior-react-developer-interview-questions/`,note:`Rendering, state, performance and architecture questions, with clear answers.`,minutes:90,title:`Senior React developer interview questions`,kind:`Interview questions`}]}]},paths:[{slug:`react`,name:`React`,description:`A step-by-step path to learn React: the HTML, CSS and JavaScript you need first, components, state and hooks, data, TypeScript and testing, then interview practice.`,level:`Beginner`,prerequisites:`None. Basic computer skills are enough.`,accentClassName:`bg-sky-500`,stepHrefs:[`/blog/essentials/html-basics/`,`/blog/essentials/css-basics/`,`/playgrounds/css-layout/`,`/quiz/css/`,`/blog/essentials/javascript-basics/`,`/blog/essentials/modern-javascript-for-react/`,`/blog/essentials/promises-and-async-await-explained/`,`/blog/essentials/javascript-event-loop-explained/`,`/quiz/javascript/`,`/blog/essentials/the-dom-explained/`,`/blog/projects/todo-list-app/`,`/blog/essentials/react-components-jsx-and-props/`,`/blog/essentials/react-state-usestate/`,`/quiz/react/`,`/blog/essentials/react-useeffect-explained/`,`/blog/essentials/fetching-data-in-react/`,`/blog/essentials/forms-in-react/`,`/blog/essentials/cors-explained/`,`/blog/essentials/typescript-for-react/`,`/blog/cheatsheet/typescript/`,`/playgrounds/git/`,`/blog/essentials/testing-react-components/`,`/interview/javascript/`,`/interview/senior-react-developer/`],hours:16},{slug:`java`,name:`Java`,description:`A step-by-step path to learn Java: the language, objects, collections and streams, exceptions, tests and build tools, databases and Spring Boot, then interview practice.`,level:`Beginner`,prerequisites:`None. Basic computer skills are enough.`,accentClassName:`bg-orange-500`,stepHrefs:`/blog/essentials/java-variables-types-and-operators/./blog/essentials/java-control-flow-if-switch-loops/./quiz/java/./blog/essentials/java-classes-and-objects/./blog/essentials/java-inheritance-interfaces-polymorphism/./blog/essentials/java-records-enums-sealed-classes/./blog/essentials/java-collections-explained/./blog/essentials/java-streams-and-lambdas-explained/./blog/essentials/java-exceptions-explained/./blog/essentials/how-to-read-a-stack-trace/./blog/essentials/maven-and-gradle-basics/./blog/essentials/unit-testing-java-with-junit/./playgrounds/git/./blog/essentials/big-o-notation-explained/./blog/leetcode/two-sum/./blog/leetcode/valid-parentheses/./playgrounds/sql/./blog/essentials/sql-joins-explained/./blog/essentials/jdbc-and-jpa-basics/./blog/essentials/spring-dependency-injection-explained/./blog/essentials/rest-api-design-best-practices/./blog/essentials/build-a-rest-api-with-spring-boot/./blog/essentials/securing-a-spring-boot-api/./quiz/spring/./interview/java/./interview/spring/./blog/essentials/java-concurrency-basics/./exams/java-se-21-developer/`.split(`.`),hours:22},{slug:`system-design`,name:`System Design`,description:`A step-by-step path to learn system design: how requests travel, scaling, databases, caching and queues, consistency, then classic design problems and interview practice.`,level:`Intermediate`,prerequisites:`You can build a small web app with a database.`,accentClassName:`bg-emerald-500`,stepHrefs:[`/blog/essentials/what-happens-when-you-type-a-url/`,`/blog/essentials/latency-numbers-every-engineer-should-know/`,`/blog/essentials/vertical-vs-horizontal-scaling/`,`/blog/essentials/rest-api-design-best-practices/`,`/blog/essentials/sql-vs-nosql/`,`/blog/essentials/database-indexes-explained/`,`/blog/essentials/replication-and-sharding-explained/`,`/blog/essentials/scale-database-vertically-or-horizontally/`,`/interview/databases-jpa/`,`/blog/essentials/load-balancers-explained/`,`/blog/essentials/http-caching-explained/`,`/blog/system-design/caching-without-stale-data/`,`/blog/essentials/message-queues-explained/`,`/blog/system-design/rate-limiter/`,`/blog/essentials/cap-theorem-and-consistency-models/`,`/blog/system-design/prevent-overselling/`,`/blog/system-design/idempotent-order-api/`,`/blog/system-design/url-shortener/`,`/blog/system-design/notification-system/`,`/blog/system-design/news-feed/`,`/blog/essentials/how-to-approach-a-system-design-interview/`,`/interview/system-design/`],hours:13}],stepId:`css-basics`}})})}));