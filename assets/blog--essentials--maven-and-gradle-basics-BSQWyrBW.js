import{t as e,x as t}from"./LoaderHider-L7Y7xzIG.js";import{a as n,i as r}from"./storageKey-C1Q5HhOi.js";import{t as i}from"./BlogArticlePage-DKS5L2C1.js";var a=n(),o=t(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(e,{children:(0,s.jsx)(i,{article:{title:`Maven and Gradle Basics for Java Projects`,description:`What a build tool does for a Java project, and how to use the two most common ones. The standard folder layout, pom.xml and build.gradle.kts, dependencies and scopes, the commands you'll run every day, and the wrapper.`,date:`2026-11-24`,urlPath:`/blog/essentials/maven-and-gradle-basics/`,html:`<p>Compiling one Java file with <code>javac</code> is easy. A real project has hundreds of files, dozens of libraries, tests, and a JAR to produce. A <strong>build tool</strong> does all of that with one command, the same way on every machine. In Java, that&#39;s almost always Maven or Gradle.</p>
<h2 id="what-a-build-tool-does">What a Build Tool Does</h2>
<ul>
<li><strong>Downloads libraries</strong> (dependencies) and the libraries they need, from Maven Central.</li>
<li><strong>Compiles</strong> your code and your tests.</li>
<li><strong>Runs the tests</strong>, and stops the build if one fails.</li>
<li><strong>Packages</strong> the result, usually as a JAR file.</li>
<li>Makes the build <strong>repeatable</strong>: a new teammate or the CI server runs the same command and gets the same result.</li>
</ul>
<h2 id="the-standard-layout">The Standard Layout</h2>
<p>Both tools expect the same folders, so you rarely configure paths:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>my-app/</span></span>
<span class="line"><span>├── pom.xml                (Maven)  or  build.gradle.kts (Gradle)</span></span>
<span class="line"><span>└── src/</span></span>
<span class="line"><span>    ├── main/</span></span>
<span class="line"><span>    │   ├── java/           your code: com/example/App.java</span></span>
<span class="line"><span>    │   └── resources/      config files, like application.properties</span></span>
<span class="line"><span>    └── test/</span></span>
<span class="line"><span>        └── java/           your tests: com/example/AppTest.java</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><h2 id="maven-pom-xml">Maven: pom.xml</h2>
<p>Maven describes the project in an XML file, the <strong>POM</strong> (Project Object Model):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">project</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> xmlns</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">=</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"http://maven.apache.org/POM/4.0.0"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">modelVersion</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>4.0.0&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">modelVersion</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>com.example&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>my-app&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>1.0&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">maven.compiler.release</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>21&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">maven.compiler.release</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">project.build.sourceEncoding</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>UTF-8&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">project.build.sourceEncoding</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>org.junit.jupiter&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">groupId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>junit-jupiter&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">artifactId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>6.1.3&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>test&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">scope</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependency</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  &#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">dependencies</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">project</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span></span></code></pre><button type="button" data-copy-code>Copy</button></div><ul>
<li><code>groupId</code>, <code>artifactId</code> and <code>version</code> identify your project, like a library&#39;s coordinates.</li>
<li><code>maven.compiler.release</code> sets the Java version.</li>
<li>Each <code>dependency</code> is a library, found by its coordinates on Maven Central.</li>
</ul>
<h3 id="maven-commands">Maven Commands</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>mvn compile</code></td>
<td>Compiles the main code</td>
</tr>
<tr>
<td><code>mvn test</code></td>
<td>Compiles and runs the tests</td>
</tr>
<tr>
<td><code>mvn package</code></td>
<td>Tests, then builds the JAR in <code>target/</code></td>
</tr>
<tr>
<td><code>mvn install</code></td>
<td>Also copies the JAR to your local repository, for other projects</td>
</tr>
<tr>
<td><code>mvn clean</code></td>
<td>Deletes <code>target/</code>, for a fresh build</td>
</tr>
<tr>
<td><code>mvn dependency:tree</code></td>
<td>Shows every library and what brought it in</td>
</tr>
</tbody></table>
</div>
<p>Commands run a <strong>lifecycle</strong>: <code>mvn package</code> also runs <code>compile</code> and <code>test</code> first. <code>mvn clean package</code> is the usual &quot;build everything from scratch&quot;.</p>
<h2 id="gradle-build-gradle-kts">Gradle: build.gradle.kts</h2>
<p>Gradle describes the build in code, usually Kotlin (<code>build.gradle.kts</code>), sometimes Groovy (<code>build.gradle</code>):</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>plugins {</span></span>
<span class="line"><span>    application</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>repositories {</span></span>
<span class="line"><span>    mavenCentral()</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>dependencies {</span></span>
<span class="line"><span>    implementation("com.google.guava:guava:33.4.5-jre")</span></span>
<span class="line"><span>    testImplementation("org.junit.jupiter:junit-jupiter:5.12.1")</span></span>
<span class="line"><span>    testRuntimeOnly("org.junit.platform:junit-platform-launcher")</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>java {</span></span>
<span class="line"><span>    toolchain {</span></span>
<span class="line"><span>        languageVersion = JavaLanguageVersion.of(21)</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>application {</span></span>
<span class="line"><span>    mainClass = "com.example.App"</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>tasks.test {</span></span>
<span class="line"><span>    useJUnitPlatform()</span></span>
<span class="line"><span>}</span></span></code></pre><button type="button" data-copy-code>Copy</button></div><p>The <code>java</code> toolchain even downloads the right JDK version if it isn&#39;t installed. <code>gradle init</code> creates a project like this for you.</p>
<h3 id="gradle-commands">Gradle Commands</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>./gradlew build</code></td>
<td>Compiles, tests and packages (JAR in <code>build/libs/</code>)</td>
</tr>
<tr>
<td><code>./gradlew test</code></td>
<td>Runs the tests</td>
</tr>
<tr>
<td><code>./gradlew run</code></td>
<td>Runs the application</td>
</tr>
<tr>
<td><code>./gradlew clean</code></td>
<td>Deletes <code>build/</code></td>
</tr>
<tr>
<td><code>./gradlew dependencies</code></td>
<td>Shows the dependency tree</td>
</tr>
</tbody></table>
</div>
<p>Gradle only redoes what changed, and caches results, so repeat builds are fast.</p>
<h2 id="dependency-scopes">Dependency Scopes</h2>
<p>Not every library is needed everywhere:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Needed for…</th>
<th>Maven scope</th>
<th>Gradle configuration</th>
</tr>
</thead>
<tbody><tr>
<td>Compiling and running the app</td>
<td><code>compile</code> (default)</td>
<td><code>implementation</code></td>
</tr>
<tr>
<td>Tests only</td>
<td><code>test</code></td>
<td><code>testImplementation</code></td>
</tr>
<tr>
<td>Running, not compiling (drivers)</td>
<td><code>runtime</code></td>
<td><code>runtimeOnly</code></td>
</tr>
<tr>
<td>Compiling, provided by the server</td>
<td><code>provided</code></td>
<td><code>compileOnly</code></td>
</tr>
</tbody></table>
</div>
<p>Putting JUnit in the test scope keeps it out of your production JAR.</p>
<h2 id="the-wrapper-mvnw-and-gradlew">The Wrapper: mvnw and gradlew</h2>
<p>Projects usually include a <strong>wrapper</strong> script (<code>./mvnw</code> or <code>./gradlew</code>) and commit it. It downloads the exact Maven or Gradle version the project needs, so nobody has to install anything, and everyone builds with the same version. Use the wrapper instead of a globally installed <code>mvn</code> or <code>gradle</code>.</p>
<h2 id="maven-or-gradle">Maven or Gradle?</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Question</th>
<th>Maven</th>
<th>Gradle</th>
</tr>
</thead>
<tbody><tr>
<td>Configuration</td>
<td>XML, declarative, very uniform</td>
<td>Kotlin or Groovy code, flexible</td>
</tr>
<tr>
<td>Learning curve</td>
<td>Gentle</td>
<td>Steeper for custom builds</td>
</tr>
<tr>
<td>Build speed</td>
<td>Good</td>
<td>Faster on big projects (caching)</td>
</tr>
<tr>
<td>Common in</td>
<td>Enterprise and Spring projects</td>
<td>Android, large multi-module builds</td>
</tr>
</tbody></table>
</div>
<p>Both are excellent. Use whichever your team or project already uses. For a new Spring Boot app, either works; start.spring.io offers both.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A build tool downloads libraries, compiles, tests and packages your project with one command.</li>
<li>Both use the same layout: <code>src/main/java</code> for code, <code>src/test/java</code> for tests.</li>
<li>Maven uses <code>pom.xml</code> and commands like <code>mvn clean package</code>; Gradle uses <code>build.gradle.kts</code> and <code>./gradlew build</code>.</li>
<li>Use scopes so test libraries stay out of the production JAR.</li>
<li>Commit and use the wrapper, so everyone builds with the same version.</li>
</ol>
`,headings:[{id:`what-a-build-tool-does`,text:`What a Build Tool Does`},{id:`the-standard-layout`,text:`The Standard Layout`},{id:`maven-pom-xml`,text:`Maven: pom.xml`},{id:`gradle-build-gradle-kts`,text:`Gradle: build.gradle.kts`},{id:`dependency-scopes`,text:`Dependency Scopes`},{id:`the-wrapper-mvnw-and-gradlew`,text:`The Wrapper: mvnw and gradlew`},{id:`maven-or-gradle`,text:`Maven or Gradle?`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`Message Queues and Event Streaming Explained`,description:`Why systems put a queue between services. Queues vs event streams like Kafka, at-least-once delivery and idempotent consumers, retries and dead-letter queues, ordering, and backpressure.`,date:`2026-11-24`,urlPath:`/blog/essentials/message-queues-explained/`},{title:`Modern JavaScript for React: Arrow Functions, Destructuring, Spread and Modules`,description:`The JavaScript syntax on every line of React code, explained with before and after examples. Arrow functions, destructuring, spread and rest, immutable updates of arrays and objects, ?? and ?., and import and export.`,date:`2026-11-24`,urlPath:`/blog/essentials/modern-javascript-for-react/`},{title:`Promises and async/await Explained`,description:`How JavaScript waits for data without freezing the page. What a promise is, then and catch, async and await, error handling with try and catch, running requests in parallel with Promise.all, and the mistakes everyone makes.`,date:`2026-11-24`,urlPath:`/blog/essentials/promises-and-async-await-explained/`},{title:`React Components, JSX and Props Explained`,description:`How a React page is built from components. What JSX is and turns into, writing components, passing data down with props, children, rendering lists with keys, and conditional rendering.`,date:`2026-11-24`,urlPath:`/blog/essentials/react-components-jsx-and-props/`}],relatedPages:[{title:`Java Quiz`,description:`Test your Java basics: equality, strings, collections, exceptions, and the keywords that come up every day.`,urlPath:`/quiz/java/`},{title:`Unit Testing in Java With JUnit: A Beginner's Guide`,description:`Set up JUnit with Maven and write your first Java unit tests. Assertions, testing exceptions, @BeforeEach, parameterized tests, reading a failure and what makes a good test.`,urlPath:`/blog/essentials/unit-testing-java-with-junit/`}]},sectionPosts:[{title:`Angular Signals Explained: signal, computed, effect and More`,urlPath:`/blog/essentials/angular-signals-explained/`},{title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,urlPath:`/blog/essentials/dockerize-a-spring-boot-app/`},{title:`Java Virtual Threads Explained: When and How to Use Them`,urlPath:`/blog/essentials/java-virtual-threads-explained/`},{title:`useMemo vs useCallback in React: When You Actually Need Them`,urlPath:`/blog/essentials/usememo-vs-usecallback/`},{title:`Web Push Notifications Explained: How They Work and How to Send One`,urlPath:`/blog/essentials/web-push-notifications-explained/`},{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`},{title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,urlPath:`/blog/essentials/uber-agent-skills-evals/`},{title:`nginx2root: What the New nginx Flaws Teach About Protecting Your Origin`,urlPath:`/blog/essentials/cloudflare-nginx2root/`},{title:`Should You Scale PostgreSQL Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-postgresql-vertically-or-horizontally/`},{title:`How to Publish Your First Expo App on the Google Play Store`,urlPath:`/blog/essentials/publish-expo-app-google-play/`},{title:`LEAD and LAG in SQL, Explained with Examples`,urlPath:`/blog/essentials/lead-and-lag-in-sql/`},{title:`Should You Scale Your Database Vertically or Horizontally?`,urlPath:`/blog/essentials/scale-database-vertically-or-horizontally/`},{title:`Classes and Objects in Java`,urlPath:`/blog/essentials/java-classes-and-objects/`},{title:`Control Flow in Java: if, switch and Loops`,urlPath:`/blog/essentials/java-control-flow-if-switch-loops/`},{title:`CSS Basics: Selectors, the Box Model and Units`,urlPath:`/blog/essentials/css-basics/`},{title:`Database Indexes Explained`,urlPath:`/blog/essentials/database-indexes-explained/`},{title:`Dependency Injection in Spring, Explained`,urlPath:`/blog/essentials/spring-dependency-injection-explained/`},{title:`Exceptions in Java: Checked, Unchecked and try-with-resources`,urlPath:`/blog/essentials/java-exceptions-explained/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,urlPath:`/blog/essentials/fetching-data-in-react/`},{title:`Forms in React: Controlled Inputs and Validation`,urlPath:`/blog/essentials/forms-in-react/`},{title:`How to Approach a System Design Interview`,urlPath:`/blog/essentials/how-to-approach-a-system-design-interview/`},{title:`HTML Basics: Elements, Forms and Accessibility`,urlPath:`/blog/essentials/html-basics/`},{title:`Inheritance, Interfaces and Polymorphism in Java`,urlPath:`/blog/essentials/java-inheritance-interfaces-polymorphism/`},{title:`Java Basics: Variables, Types and Operators`,urlPath:`/blog/essentials/java-variables-types-and-operators/`},{title:`Java Concurrency Basics: Threads, Executors and Virtual Threads`,urlPath:`/blog/essentials/java-concurrency-basics/`},{title:`JavaScript Basics: Variables, Functions, Arrays and Objects`,urlPath:`/blog/essentials/javascript-basics/`},{title:`JDBC and JPA Basics: How Java Talks to a Database`,urlPath:`/blog/essentials/jdbc-and-jpa-basics/`},{title:`Latency, Throughput and the Numbers Every Engineer Should Know`,urlPath:`/blog/essentials/latency-numbers-every-engineer-should-know/`},{title:`Load Balancers Explained`,urlPath:`/blog/essentials/load-balancers-explained/`},{title:`Maven and Gradle Basics for Java Projects`,urlPath:`/blog/essentials/maven-and-gradle-basics/`},{title:`Message Queues and Event Streaming Explained`,urlPath:`/blog/essentials/message-queues-explained/`},{title:`Modern JavaScript for React: Arrow Functions, Destructuring, Spread and Modules`,urlPath:`/blog/essentials/modern-javascript-for-react/`},{title:`Promises and async/await Explained`,urlPath:`/blog/essentials/promises-and-async-await-explained/`},{title:`React Components, JSX and Props Explained`,urlPath:`/blog/essentials/react-components-jsx-and-props/`},{title:`Records, Enums and Sealed Classes in Modern Java`,urlPath:`/blog/essentials/java-records-enums-sealed-classes/`},{title:`Replication and Sharding Explained`,urlPath:`/blog/essentials/replication-and-sharding-explained/`},{title:`Scaling Explained: Vertical vs Horizontal, and Stateless Servers`,urlPath:`/blog/essentials/vertical-vs-horizontal-scaling/`},{title:`Securing a Spring Boot API: Authentication Basics`,urlPath:`/blog/essentials/securing-a-spring-boot-api/`},{title:`SQL vs NoSQL: How to Choose a Database`,urlPath:`/blog/essentials/sql-vs-nosql/`},{title:`State in React: useState and Re-renders`,urlPath:`/blog/essentials/react-state-usestate/`},{title:`Testing React Components with Testing Library`,urlPath:`/blog/essentials/testing-react-components/`},{title:`The CAP Theorem and Consistency Models, Explained`,urlPath:`/blog/essentials/cap-theorem-and-consistency-models/`},{title:`The DOM Explained: Select, Change and Listen`,urlPath:`/blog/essentials/the-dom-explained/`},{title:`TypeScript for React: Props, State and Events`,urlPath:`/blog/essentials/typescript-for-react/`},{title:`useEffect Explained, and When You Don't Need It`,urlPath:`/blog/essentials/react-useeffect-explained/`},{title:`Build a REST API With Spring Boot, Step by Step`,urlPath:`/blog/essentials/build-a-rest-api-with-spring-boot/`},{title:`Java Collections Explained: List, Set, Map and Queue`,urlPath:`/blog/essentials/java-collections-explained/`},{title:`Java Streams and Lambdas Explained With Real Examples`,urlPath:`/blog/essentials/java-streams-and-lambdas-explained/`},{title:`Unit Testing in Java With JUnit: A Beginner's Guide`,urlPath:`/blog/essentials/unit-testing-java-with-junit/`},{title:`HTTP Caching Explained: Cache-Control, ETag and Friends`,urlPath:`/blog/essentials/http-caching-explained/`},{title:`REST API Design: 10 Rules That Age Well`,urlPath:`/blog/essentials/rest-api-design-best-practices/`},{title:`SQL Joins Explained With One Small Example`,urlPath:`/blog/essentials/sql-joins-explained/`},{title:`The JavaScript Event Loop, Explained`,urlPath:`/blog/essentials/javascript-event-loop-explained/`},{title:`CORS Explained: Why Your Fetch Is Blocked and How to Fix It`,urlPath:`/blog/essentials/cors-explained/`},{title:`Git Merge vs Rebase, Explained`,urlPath:`/blog/essentials/git-merge-vs-rebase/`},{title:`Backlinks Explained for Developers`,urlPath:`/blog/essentials/backlinks-explained/`},{title:`ROW_NUMBER in SQL, Explained with Examples`,urlPath:`/blog/essentials/row-number-in-sql/`},{title:`Claude Certified Associate (Foundations): A Study Guide`,urlPath:`/blog/essentials/claude-certified-associate-foundations-study-guide/`},{title:`Delete Old Documents and Keep Only the Latest per Type`,urlPath:`/blog/essentials/delete-old-documents-keep-latest-per-type/`},{title:`A Modern CSS Reset, Explained Line by Line`,urlPath:`/blog/essentials/modern-css-reset/`},{title:`What Happens When You Type a URL and Press Enter`,urlPath:`/blog/essentials/what-happens-when-you-type-a-url/`},{title:`How to Read a Stack Trace Without Panicking`,urlPath:`/blog/essentials/how-to-read-a-stack-trace/`},{title:`How to Undo Almost Anything in Git`,urlPath:`/blog/essentials/how-to-undo-almost-anything-in-git/`},{title:`Big O Notation Explained, With Examples`,urlPath:`/blog/essentials/big-o-notation-explained/`},{title:`12 Practical Web Projects to Master HTML, CSS & JavaScript`,urlPath:`/blog/essentials/12-practical-web-projects-using-html-css-and-javascript/`}],learningPaths:[{slug:`java`,name:`Java`,href:`/blog/essentials/maven-and-gradle-basics/`,stepNumber:12,stepCount:29,stageNumber:4,stageTitle:`Tests and build tools`,previous:{href:`/learning-paths/java/how-to-read-a-stack-trace/`,title:`How to Read a Stack Trace Without Panicking`},next:{href:`/learning-paths/java/unit-testing-java-with-junit/`,title:`Unit Testing in Java With JUnit: A Beginner's Guide`}}]})})}));