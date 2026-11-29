import{t as e,x as t}from"./LoaderHider-L7Y7xzIG.js";import{a as n,i as r}from"./storageKey-C1Q5HhOi.js";import{t as i}from"./BlogArticlePage-DKS5L2C1.js";var a=n(),o=t(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(e,{children:(0,s.jsx)(i,{article:{title:`Git Merge vs Rebase, Explained`,description:`Merge and rebase both bring the changes of one branch into another, but they leave a different history. See what each one does to your commits, when to use which, and the one rule that keeps rebase safe.`,date:`2026-11-20`,urlPath:`/blog/essentials/git-merge-vs-rebase/`,html:`<p>Your branch <code>feature</code> started from <code>main</code>, and since then both have new commits. To bring them together, Git gives you two tools: <code>git merge</code> and <code>git rebase</code>. Both end with the same files. They differ in the history they leave behind.</p>
<h2 id="the-starting-point">The Starting Point</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>          C---D   feature</span></span>
<span class="line"><span>         /</span></span>
<span class="line"><span>    A---B---E---F   main</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>You made commits C and D on <code>feature</code>. Meanwhile, teammates added E and F to <code>main</code>.</p>
<h2 id="what-merge-does">What Merge Does</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> switch</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> feature</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> merge</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> main</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>          C---D---M   feature</span></span>
<span class="line"><span>         /       /</span></span>
<span class="line"><span>    A---B---E---F   main</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>Merge creates a new <strong>merge commit</strong> M with two parents, D and F. Nothing that existed is changed: C and D keep their IDs. The history shows exactly what happened, including that two lines of work ran in parallel.</p>
<p>When the target branch has no new commits, there&#39;s nothing to join, and Git just moves the branch pointer forward: a <strong>fast-forward</strong>, with no merge commit. <code>git merge --no-ff</code> forces a merge commit anyway, which some teams use to keep a visible trace of each feature.</p>
<h2 id="what-rebase-does">What Rebase Does</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> switch</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> feature</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rebase</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> main</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>                  C'--D'   feature</span></span>
<span class="line"><span>                 /</span></span>
<span class="line"><span>    A---B---E---F   main</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>Rebase takes your commits C and D, sets them aside, moves <code>feature</code> to the tip of <code>main</code>, then replays them one by one as <strong>new commits</strong> C&#39; and D&#39;. Same changes, new parents, so new IDs. The history is a straight line, as if you had started your work after F.</p>
<p>Merging <code>feature</code> into <code>main</code> afterwards is a fast-forward.</p>
<h2 id="side-by-side">Side by Side</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Merge</th>
<th>Rebase</th>
</tr>
</thead>
<tbody><tr>
<td>History</td>
<td>True, with branches and merge commits</td>
<td>Linear, rewritten</td>
</tr>
<tr>
<td>Existing commits</td>
<td>Untouched</td>
<td>Replaced by copies with new IDs</td>
</tr>
<tr>
<td>Conflicts</td>
<td>Solved once, in the merge commit</td>
<td>Solved per replayed commit, maybe several</td>
</tr>
<tr>
<td>Safe on shared branch</td>
<td>Yes</td>
<td>No (see below)</td>
</tr>
<tr>
<td>Undo</td>
<td><code>git reset --hard HEAD~1</code> before push</td>
<td><code>git reflog</code> to find the old tip</td>
</tr>
</tbody></table>
</div>
<h2 id="the-golden-rule">The Golden Rule</h2>
<p><strong>Don&#39;t rebase commits that other people already have.</strong> Rebase replaces commits with copies. If a teammate based work on your old C and D, and you push C&#39; and D&#39; with a force push, their history and yours now disagree: they&#39;ll see duplicated commits and confusing conflicts.</p>
<p>Rebasing your own branch that nobody else uses is fine, even after you pushed it. You&#39;ll need to force push, and the safe way is:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> push</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --force-with-lease</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p><code>--force-with-lease</code> refuses to overwrite the remote branch if someone pushed to it since you last fetched, while a plain <code>--force</code> overwrites their work silently.</p>
<h2 id="conflicts-during-a-rebase">Conflicts During a Rebase</h2>
<p>Since each commit is replayed, a conflict can stop the rebase at any of them:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># fix the files Git lists, then:</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> add</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> .</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rebase</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --continue</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E"># or give up and go back to how things were:</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rebase</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --abort</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>If the same lines conflict in several commits, you&#39;ll solve them several times. <code>git config --global rerere.enabled true</code> makes Git remember your resolutions and reuse them.</p>
<h2 id="cleaning-up-with-interactive-rebase">Cleaning Up With Interactive Rebase</h2>
<p>Before opening a pull request, you can tidy your own commits:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">git</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rebase</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -i</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> main</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>Git opens a list of your commits, oldest first. Change <code>pick</code> to:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Word</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>reword</code></td>
<td>Keep the commit, change its message</td>
</tr>
<tr>
<td><code>squash</code></td>
<td>Fold it into the previous one, keep both messages</td>
</tr>
<tr>
<td><code>fixup</code></td>
<td>Fold it into the previous one, drop its message</td>
</tr>
<tr>
<td><code>drop</code></td>
<td>Remove the commit</td>
</tr>
</tbody></table>
</div>
<p>Reorder lines to reorder commits. &quot;fix typo&quot; and &quot;oops&quot; commits disappear before anyone reviews them.</p>
<h2 id="which-one-to-use">Which One to Use</h2>
<p>A workflow that many teams use:</p>
<ol>
<li><strong>Update your own feature branch with rebase</strong>: <code>git pull --rebase</code> or <code>git rebase main</code>. Your commits stay on top, with no &quot;Merge branch &#39;main&#39; into feature&quot; noise.</li>
<li><strong>Bring a finished feature into <code>main</code> with a merge</strong>, often a squash merge through the pull request, so <code>main</code> gets one commit per feature.</li>
<li><strong>Never rebase <code>main</code></strong> or any branch others build on.</li>
</ol>
<p>If your team values a history that shows exactly what happened, merge everywhere: it&#39;s never wrong, just noisier. If it values a readable, linear log, rebase private branches. Either way, decide once and write it in the contributing guide.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Both combine branches; merge adds a merge commit, rebase replays your commits on top.</li>
<li>Merge keeps history true and never rewrites commits.</li>
<li>Rebase gives a linear history but creates new commits.</li>
<li>Only rebase commits nobody else has; push with <code>--force-with-lease</code>.</li>
<li>Use <code>git rebase -i</code> to clean up your commits before review.</li>
</ol>
`,headings:[{id:`the-starting-point`,text:`The Starting Point`},{id:`what-merge-does`,text:`What Merge Does`},{id:`what-rebase-does`,text:`What Rebase Does`},{id:`side-by-side`,text:`Side by Side`},{id:`the-golden-rule`,text:`The Golden Rule`},{id:`conflicts-during-a-rebase`,text:`Conflicts During a Rebase`},{id:`cleaning-up-with-interactive-rebase`,text:`Cleaning Up With Interactive Rebase`},{id:`which-one-to-use`,text:`Which One to Use`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Backlinks Explained for Developers`,description:`What backlinks are, why search engines care, what nofollow, sponsored and ugc change, how to see who links to you, and honest ways for a developer to earn links without risking a penalty.`,date:`2026-11-19`,urlPath:`/blog/essentials/backlinks-explained/`},{title:`ROW_NUMBER in SQL, Explained with Examples`,description:`ROW_NUMBER gives each row a number, 1, 2, 3, starting over for each group. Learn its syntax, PARTITION BY and ORDER BY, how it differs from RANK and DENSE_RANK, and how to use it for top N per group, the latest row, duplicates and pagination.`,date:`2026-11-18`,urlPath:`/blog/essentials/row-number-in-sql/`},{title:`Claude Certified Associate (Foundations): A Study Guide`,description:`What the Claude Certified Associate – Foundations exam covers, domain by domain, with the ideas to know, exam tips, a study plan, and a free practice exam to check you're ready.`,date:`2026-11-17`,urlPath:`/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Delete Old Documents and Keep Only the Latest per Type`,description:`A user has many documents of different types and you only want the most recent one of each. Learn how to find and delete the older ones safely in PostgreSQL, MySQL and MongoDB, keep the last N, and stop duplicates from coming back.`,date:`2026-11-17`,urlPath:`/blog/essentials/delete-old-documents-keep-latest-per-type/`}],relatedPages:[{title:`Git Playground`,description:`Practice Git online, free: type git commit, branch, switch, merge, rebase, cherry-pick, reset and revert in your browser, see the commit graph change live, and solve exercises.`,urlPath:`/playgrounds/git/`},{title:`Git Quiz`,description:`How well do you know Git? Test yourself on commits, branches, merging, rebasing, and undoing mistakes.`,urlPath:`/quiz/git/`},{title:`Git interview questions`,description:`Practice Git interview questions on merge and rebase, reset and revert, fetch and pull, and stash, with clear answers.`,urlPath:`/interview/git/`}]},sectionPosts:[{title:`Angular Signals Explained: signal, computed, effect and More`,urlPath:`/blog/essentials/angular-signals-explained/`},{title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,urlPath:`/blog/essentials/dockerize-a-spring-boot-app/`},{title:`Java Virtual Threads Explained: When and How to Use Them`,urlPath:`/blog/essentials/java-virtual-threads-explained/`},{title:`useMemo vs useCallback in React: When You Actually Need Them`,urlPath:`/blog/essentials/usememo-vs-usecallback/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,urlPath:`/blog/essentials/web-push-notifications-explained/`},{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`},{title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,urlPath:`/blog/essentials/uber-agent-skills-evals/`},{title:`nginx2root: What the New nginx Flaws Teach About Protecting Your Origin`,urlPath:`/blog/essentials/cloudflare-nginx2root/`},{title:`Should You Scale PostgreSQL Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-postgresql-vertically-or-horizontally/`},{title:`How to Publish Your First Expo App on the Google Play Store`,urlPath:`/blog/essentials/publish-expo-app-google-play/`},{title:`LEAD and LAG in SQL, Explained with Examples`,urlPath:`/blog/essentials/lead-and-lag-in-sql/`},{title:`Should You Scale Your Database Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-database-vertically-or-horizontally/`},{title:`Classes and Objects in Java`,urlPath:`/blog/essentials/java-classes-and-objects/`},{title:`Control Flow in Java: if, switch and Loops`,urlPath:`/blog/essentials/java-control-flow-if-switch-loops/`},{title:`CSS Basics: Selectors, the Box Model and Units`,urlPath:`/blog/essentials/css-basics/`},{title:`Database Indexes Explained`,urlPath:`/blog/essentials/database-indexes-explained/`},{title:`Dependency Injection in Spring, Explained`,urlPath:`/blog/essentials/spring-dependency-injection-explained/`},{title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,urlPath:`/blog/essentials/java-exceptions-explained/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,urlPath:`/blog/essentials/fetching-data-in-react/`},{title:`Forms in React: Controlled Inputs and Validation`,urlPath:`/blog/essentials/forms-in-react/`},{title:`How to Approach a System Design Interview`,urlPath:`/blog/essentials/how-to-approach-a-system-design-interview/`},{title:`HTML Basics: Elements, Forms and Accessibility`,urlPath:`/blog/essentials/html-basics/`},{title:`Inheritance, Interfaces and Polymorphism in Java`,urlPath:`/blog/essentials/java-inheritance-interfaces-polymorphism/`},{title:`Java Basics: Variables, Types and Operators`,urlPath:`/blog/essentials/java-variables-types-and-operators/`},{title:`Java Concurrency Basics: Threads, Executors and Virtual Threads`,urlPath:`/blog/essentials/java-concurrency-basics/`},{title:`JavaScript Basics: Variables, Functions, Arrays and Objects`,urlPath:`/blog/essentials/javascript-basics/`},{title:`JDBC and JPA Basics: How Java Talks to a Database`,urlPath:`/blog/essentials/jdbc-and-jpa-basics/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,urlPath:`/blog/essentials/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,urlPath:`/blog/essentials/load-balancers-explained/`},{title:`Maven and Gradle Basics for Java Projects`,urlPath:`/blog/essentials/maven-and-gradle-basics/`},{title:`Message Queues and Event Streaming Explained`,urlPath:`/blog/essentials/message-queues-explained/`},{title:`Modern JavaScript for React: Arrow Functions, Destructuring, Spread and Modules`,urlPath:`/blog/essentials/modern-javascript-for-react/`},{title:`Promises and async/await Explained`,urlPath:`/blog/essentials/promises-and-async-await-explained/`},{title:`React Components, JSX and Props Explained`,urlPath:`/blog/essentials/react-components-jsx-and-props/`},{title:`Records, Enums and Sealed Classes in Modern Java`,urlPath:`/blog/essentials/java-records-enums-sealed-classes/`},{title:`Replication and Sharding Explained`,urlPath:`/blog/essentials/replication-and-sharding-explained/`},{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,urlPath:`/blog/essentials/vertical-vs-horizontal-scaling/`},{title:`Securing a Spring Boot API: Authentication Basics`,urlPath:`/blog/essentials/securing-a-spring-boot-api/`},{title:`SQL vs NoSQL: How to Choose a Database`,urlPath:`/blog/essentials/sql-vs-nosql/`},{title:`State in React: useState and Re-renders`,urlPath:`/blog/essentials/react-state-usestate/`},{title:`Testing React Components with Testing Library`,urlPath:`/blog/essentials/testing-react-components/`},{title:`The CAP Theorem and Consistency Models, Explained`,urlPath:`/blog/essentials/cap-theorem-and-consistency-models/`},{title:`The DOM Explained: Select, Change and Listen`,urlPath:`/blog/essentials/the-dom-explained/`},{title:`TypeScript for React: Props, State and Events`,urlPath:`/blog/essentials/typescript-for-react/`},{title:`useEffect Explained, and When You Don't Need It`,urlPath:`/blog/essentials/react-useeffect-explained/`},{title:`Build a REST API With Spring Boot, Step by Step`,urlPath:`/blog/essentials/build-a-rest-api-with-spring-boot/`},{title:`Java Collections Explained: List, Set, Map and Queue`,urlPath:`/blog/essentials/java-collections-explained/`},{title:`Java Streams and Lambdas Explained With Real Examples`,urlPath:`/blog/essentials/java-streams-and-lambdas-explained/`},{title:`Unit Testing in Java With JUnit: A Beginner's Guide`,urlPath:`/blog/essentials/unit-testing-java-with-junit/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,urlPath:`/blog/essentials/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,urlPath:`/blog/essentials/rest-api-design-best-practices/`},{title:`SQL Joins Explained With One Small Example`,urlPath:`/blog/essentials/sql-joins-explained/`},{title:`The JavaScript Event Loop, Explained`,urlPath:`/blog/essentials/javascript-event-loop-explained/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,urlPath:`/blog/essentials/cors-explained/`},{title:`Git Merge vs Rebase, Explained`,urlPath:`/blog/essentials/git-merge-vs-rebase/`},{title:`Backlinks Explained for Developers`,urlPath:`/blog/essentials/backlinks-explained/`},{title:`ROW_NUMBER in SQL, Explained with Examples`,urlPath:`/blog/essentials/row-number-in-sql/`},{title:`Claude Certified Associate (Foundations): A Study Guide`,urlPath:`/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Delete Old Documents and Keep Only the Latest per Type`,urlPath:`/blog/essentials/delete-old-documents-keep-latest-per-type/`},{title:`A Modern CSS Reset, Explained Line by Line`,urlPath:`/blog/essentials/modern-css-reset/`},{title:`What Happens When You Type a URL and Press Enter`,urlPath:`/blog/essentials/what-happens-when-you-type-a-url/`},{title:`How to Read a Stack Trace Without Panicking`,urlPath:`/blog/essentials/how-to-read-a-stack-trace/`},{title:`How to Undo Almost Anything in Git`,urlPath:`/blog/essentials/how-to-undo-almost-anything-in-git/`},{title:`Big O Notation Explained, With Examples`,urlPath:`/blog/essentials/big-o-notation-explained/`},{title:`12 Practical Web Projects to Master HTML, CSS & JavaScript`,urlPath:`/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`}]})})}));