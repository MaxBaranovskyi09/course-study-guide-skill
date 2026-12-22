---
name: course-study-guide
description: Builds an interactive exam study-guide website for any course (calculus, linear algebra, algorithms and more) from lectures and exam questions. Use for "make a study guide, revision notes or exam prep site".
---

# Course study guide

The result is one website, in the language of the course, where every exam topic is explained from scratch, with step-by-step examples, figures and tables, interactive labs, exam questions and practice problems. A separate file holds Quizlet cards. The goal: a student can prepare from this site without opening anything else.

Sections: 1 inputs · 2 process · 3 topic page · 4 markup · 5 adapting to the subject · 6 formulas · 7 Quizlet · 8 validation · 9 site code · 10 delivery.

## 1. Inputs

Needed: **lectures** (PDF, notes, slides) and the **list of exam questions** or a syllabus. Good to know: exam format (written and oral parts, points), date, what the student already knows, devices. Ask for what is missing in one short message and keep working on stated assumptions:

- no questions: build the list from lecture headings and definitions, and label it as your own;
- no lectures: use the standard syllabus and warn that notation may differ from the lecturer's;
- unknown format: assume both theory and "apply the method" problems;
- unknown level: explain from scratch.

Take the date, points and level only from the user; never make them up. Read the lectures in full: the exam follows them, so notation, names and the order of steps must match.

## 2. Process

The order matters: a flaw in the sample page repeats in every topic, so get one topic right first.

1. **Inventory.** For each topic, write in `PLAN.md`: question → place in the lecture → page section; every method the student must be able to carry out (algorithm, calculation technique, proof scheme); every worked number example in the lecture; notation; lecture errors and inconsistencies.
2. **Subject profile** (section 5): which methods, figures, labs and checks this course needs. Add it to `PLAN.md`.
3. **Sample page:** the site code (section 9) and one complete topic. Pick a dense one with several methods, not the introduction.
4. **Learning-effectiveness validation** (section 8) by a separate agent that did not write the sample. If it fails, fix and validate again until it passes. Without subagents, do it yourself in a separate pass: reread the page as the student would and fill in the same table.
5. **Show the sample** to the user with a link and keep going. Put their feedback into the shared code or `PLAN.md`, not into one topic only.
6. **Remaining topics** follow the sample, priority topics first. They can run in parallel: each agent gets `PLAN.md`, the sample topic, sections 3–6 of this skill and the lecture, and changes only its own `topics/tNN.html`, `labs/lNN.js` and `quizlet/tNN.txt`. Only the lead changes shared files.
7. **Check, publish, cards** (sections 7 and 10).

For a large course, save finished topics to permanent storage straight away and say which ones are ready.

## 3. Topic page: order of blocks

| No. | Block | Purpose |
|---|---|---|
| 1 | "Start with the basics" | 2–4 paragraphs from scratch: what the topic is about, 3–5 key concepts, which methods may be on the exam |
| 2 | Theory sections `tN-s1…` (5–12) | one section = one idea for 5–10 minutes: definition with a figure → property or theorem → method → example → common mistakes → "Check yourself" |
| 3 | "Review in 15 minutes" `tN-rev` | 8–16 lines of "linked name: the point"; the short route for the night before |
| 4 | "Interactive" `tN-lab` | the student runs the method and checks each step |
| 5 | "Exam questions" `tN-oral` | the lecturer's questions word for word: plan → full answer |
| 6 | "Practice problems" `tN-tasks` | final self-test, levels 1–3 |

Labs always sit at the end of the topic, never in a separate tab. The site has no flashcards, drill mode or progress tracking: Quizlet covers cards.

**Five steps.** Every core method goes through: recipe → full example → "Finish it yourself" → lab → problem. Each step gives less help and uses different data; otherwise the student recognises the answer instead of working it out. A problem never reuses the numbers of the example, the exercise or the lab's first variant.

**Core and extra.** Keep visible what is needed to answer a question or solve a typical problem. A method the lecture spells out step by step is always core. Long technical proofs, second methods, reference tables and history go into `details.extra`. Everything named in an oral answer plan must appear in the visible text, at least in one sentence.

**Examples** sit in the section they illustrate. Use the lecture's examples first, then your own. Each step says what we do and **why this step**. Do not skip steps: "clearly" and "after simplifying" are exactly where a beginner gets lost.

**Terms.** Explain each new term in one sentence where it first appears, even if another topic covers it. Use one notation throughout a topic.

**Form.** Object or relationship → figure. State that changes step by step → several figures in the same coordinates, or a state table. Comparing two or more concepts → table. A single action → text. A caption states the conclusion ("The tangent lies below the graph"), not a title. No decorative pictures.

**Length.** Paragraphs up to 4 lines on a laptop. Between any two phone screens of text there is a figure, a table or a "Check yourself". Visible theory stays under about 40,000 px at a width of 360; beyond that, collapse or split.

**Language.** Plain, addressed to "you", no officialese.

## 4. Topic markup

`topics/tNN.html` holds only the article content. The site code adds the topic title, contents, navigation, problem numbers and the labels "Finish it yourself", "Check yourself", "Answer." and "extra".

```html
<section class="intro"><h2>Start with the basics</h2><p>…</p></section>

<h2 id="t3-s1">Section title</h2>
<div class="def"><b>Term</b> is …</div>
<div class="thm"><b>Theorem.</b> Conditions. Conclusion.<p><b>Why.</b> The idea in 1–3 sentences.</p></div>
<p class="lec"><b>Check your lecture notes.</b> The lecture says …, the correct version is …, because …</p>

<section class="algo" id="t3-method"><h3>Method name</h3>
<p><b>What for.</b> …</p><p><b>When it applies.</b> …</p><p><b>Idea.</b> …</p>
<h4>How to write it in the exam</h4>
<ol class="recipe"><li>Verb: what to write on paper …</li></ol></section>

<section class="ex"><h3>Example 3.1. Title</h3><p>Statement.</p>
<ol class="steps"><li class="side"><div>Step and reason.</div><figure class="fig" data-fig="plot">…</figure></li><li>…</li></ol>
<p class="ans">…</p></section>

<section class="ex half"><h3>Exercise title</h3><p>Statement. The first steps are done; finish the rest on paper.</p>
<table class="st"><tr><th>Step</th><th>State</th></tr><tr><td>1</td><td>…</td></tr><tr><td class="q"></td><td class="q"></td></tr></table>
<details><summary>Full solution</summary><div class="db"><p>…</p><p class="ans">…</p></div></details></section>

<div class="warn"><b>Common mistakes</b><ul><li>…</li></ul></div>
<div class="check"><p>A 20–40 second question: apply or explain, not name.</p>
<details><summary>Answer</summary><div class="db"><p>The answer, why it holds, and why the popular wrong answer is wrong.</p></div></details></div>
<details class="extra"><summary>Second method</summary><div class="db">…</div></details>

<h2 id="t3-rev">Review in 15 minutes</h2>
<ul class="rev"><li><a href="#t3-method">Name</a>: the point in one sentence or formula.</li></ul>
<div data-labs="Do the step on paper first, then press Next and compare."></div>

<h2 id="t3-oral">Exam questions</h2>
<article class="oral"><h3>3.1. The lecturer's question, word for word</h3>
<details><summary>Plan</summary><div class="db"><p>point → point → example. <a href="#t3-s1">Review</a></p></div></details>
<details><summary>Full answer</summary><div class="db"><p>60–90 seconds of speech, 130–200 words. The last paragraph is a concrete "For example, …".</p></div></details></article>

<h2 id="t3-tasks">Practice problems</h2>
<article class="task" data-lvl="1"><p>Statement.</p>
<details><summary>Hint</summary><div class="db"><p>The first step, without the answer.</p></div></details>
<details><summary>Solution</summary><div class="db"><p>The working, not just the number.</p><p class="ans">…</p></div></details></article>
```

Problem levels: 1 basic (one action), 2 exam level (the whole method), 3 harder (several ideas or a proof); ordered from 1 to 3, roughly 30/50/20%. Every core method has at least one level 2 problem.

Every section has a `check`; a section with a method has two, one of them "do the next step" or "find the mistake". Tables: `st` for states (cells `cur` now, `new` changed, `fix` settled, `q` empty), `mx` for a matrix with labels, `stack` for wordy tables with 3 or more columns (rows become blocks on a phone). Figures in a row: `<div class="figs">…</div>`. Code: `<pre class="code">`, lines up to about 42 characters.

**Proofs** asked in the exam are written like a method: the idea in one sentence → `steps` with a reason for each → where each condition is used → a counterexample when a condition is dropped. "Finish it yourself" for a proof: missing reasons or a missing middle step. Problem: reproduce the proof from its plan.

**Figures** are given as data:
```html
<figure class="fig" data-fig="plot"><script type="application/json">{"x":[-1,3],"y":[-1,5],"f":["x^2"],"l":[[0,-1,2,3]],"p":[[1,1,"A"]],"t":"Parabola and its tangent at point A"}</script><figcaption>The tangent at \(A\) touches the parabola once</figcaption></figure>
```
- `plot`: `f` functions of x (`+ - * / ^`, brackets, `sin cos tan asin acos atan sinh cosh ln exp sqrt abs`, `pi`, `e`; write multiplication explicitly), or `{"e":"1/x","c":2,"a":0.1,"b":3}` (colour 1–4, range); `area` `[{"f":"x^2","g":"0","a":0,"b":1}]`; `v` vectors `[x1,y1,x2,y2,"a"]`; `l` dashed segments; `p` points `[x,y,"A"]`, a fourth element of 1 makes the point hollow; `"eq":1` equal axis scales (required for vectors and circles).
- `graph`: `{"w":320,"h":200,"n":{"A":[40,40],"B":[160,40]},"e":"A-B:4 B>A","node":{"cur":"B","done":"A"},"edge":{"on":"A-B"},"lab":{"A":"0"}}`; works for graphs, trees, linked lists, automata and diagrams.
- `arr`: `{"a":[5,2,8],"cur":[1],"done":[0],"lab":{"1":"i"}}`; an array, stack, queue or table row.

Common to all: `t` is a short description for screen readers (always write it); `w` and `h` set the size (except in `arr`). States: `cur` current, `done` processed, `front` waiting; `graph` also takes `names` (a label instead of the vertex name).

For another kind of figure, add a function to `FIG` in `src/app.js`, or insert an SVG with `viewBox`, `role="img"` and `aria-label`. Inside SVG, write formulas in Unicode.

**Labs** live in `labs/lNN.js`, 1–4 per topic with methods:
```js
LABS[3]=[{title:"Newton's method",lead:'Predict the next approximation, then press Next.',init:function(el){
  choose(el,{'Example 1':1.5,'Example 2':3},function(host,x0){
    var fr=[];/* compute the states with the method; do not type them in by hand */
    Stepper(host,fr.map(function(s){return {html:FIG.plot({…}),msg:'Explanation with \\(x_1\\)'}}))})}}];
```
`Stepper(host, frames)`: steps `{html,msg}` with next, back and auto buttons. `trace(host, 'code', frames)`: frames `{line,vars,html,msg}`; highlights the code line and shows the variables. For parameters the student turns, use `<input type="range">` and redraw `FIG.plot`. A lab must reveal something: let the student predict a step, change a condition, or see where the method breaks.

## 5. Adapting to the subject

The page structure stays the same; the content differs. Find the row for the subject; if there is none, fill in a similar row in `PLAN.md`.

| Subject | What counts as a "method" | Figures and tables | Labs | Checking answers |
|---|---|---|---|---|
| **Calculus** | computing a limit, derivative or integral; curve sketching; series convergence; ε–δ; Taylor's formula | graphs with tangent, area, asymptotes; ε-band; sign table for \(f'\), \(f''\); "form → technique" table | ε–δ with a slider; tangent as the limit of secants; Riemann sums; Taylor approximation; partial sums | `sympy` + numeric substitution |
| **Linear algebra and analytic geometry** | Gaussian elimination, determinant, inverse, rank, eigenvalues, orthogonalisation, reducing a quadric, equations of lines and planes | the matrix after each operation, with the operation written; vectors and lines on `plot` with `eq`; 3D sketches; "rank → number of solutions" table, canonical equations | elimination step by step; a 2×2 matrix acting on a grid and a vector; projection; relative position of lines | `sympy`/`numpy`, substitute the solution back |
| **Algorithms and data structures** | running an algorithm by hand; operations on a structure; complexity analysis; recurrences; invariants | array, tree or graph after each operation; variable trace table; complexity table (worst, average, memory); code beside the state | `trace`: code + variables + structure; operation counts as n grows; insertion and deletion | run the code on the example and on random data, compare with a brute-force solution |
| **Probability** | choosing a model, total probability, Bayes, moments, estimators | tree, distribution table, density with shaded area | simulation against the formula; distribution parameters | exact enumeration or simulation |
| **Discrete mathematics** | graph algorithms, formula transformations, induction, counting | graphs, trees, truth tables, Venn diagrams | step-by-step algorithms | exhaustive search by script |
| **Physics, electrical engineering** | model → equation → solution → units | force and circuit diagrams, graphs of quantities | parameters with a slider | units, limiting cases |
| **Descriptive subjects** | comparison, classification, case analysis, building an argument | relationship diagrams, timeline, comparison tables | sorting by features, a case step by step | compare with the lecture, cite the place |

Easy places to slip:

- **Calculus.** Before any computation, teach *choosing* the technique: a table or decision tree by the form of the expression. Check a theorem's conditions in every example (L'Hôpital only for \(0/0\) and \(\infty/\infty\), continuity on the interval). Every definition comes with its meaning in words, a figure and a case where it fails. Do not forget \(+C\), the domain, and the absolute value inside the logarithm.
- **Linear algebra.** Show both views: computation and geometry. Label every operation (\(R_2 \to R_2 - 3R_1\)). Choose numbers so that intermediate values are small integers. Treat degenerate cases separately: zero determinant, free variables, repeated eigenvalues. Test matrices wider than 4 columns on a phone.
- **Algorithms.** Use the course's programming language; if there is none, ask or use the lecture's pseudocode. The code must actually run. For each algorithm: idea without code → trace on 5–7 elements → code → complexity *with an explanation of where it comes from* → when it fails. Edge cases: empty input, one element, equal keys. A trace table row is the state after a pass, as written on paper.

### Problems from Algotester and LeetCode (algorithms, data structures, programming)

For subjects where a solution is a program, add **4–8 problems from both sites** to each topic with methods, chosen for the methods of that topic. Set `"judge":1` in `course.json` and `check.js` will require this block. It goes at the end of `tN-tasks`, after your own problems: those prepare for the written exam (tracing, complexity), these teach writing code that works. Neither replaces the other.

```html
<section class="oj"><h3>Practice on Algotester and LeetCode</h3>
<article><p><a href="https://leetcode.com/problems/binary-search/">Binary Search</a> · LeetCode, Easy</p>
<p><b>What it trains.</b> Boundaries in binary search. The task in one sentence, in your own words.</p>
<details><summary>Hint</summary><div class="db"><p>What to pay attention to, without the solution.</p></div></details>
<details><summary>Solution idea</summary><div class="db"><p>The approach, why it is correct, complexity \(O(\log n)\), edge cases.</p></div></details></article>
</section>
```

How to choose:

1. **Search.** Take the topic's methods from `PLAN.md` and search for each one: `site:algotester.com/en/ArchiveProblem …` and `site:leetcode.com/problems …`; for LeetCode also the topic lists `leetcode.com/problem-list/topic-name/`. Algotester problem pages usually have no topic tags, so search by content (and in contest editorials on the site) and judge by the statement.
2. **Open every statement.** Titles mislead: "Швидке сортування" ("Quick sort") on Algotester (20067) asks for the fewest subsequence moves, not for quicksort. Do not pick a problem by title or from memory, and never invent numbers. If a statement will not open, look for a description of it; if you cannot confirm it, leave it out.
3. **Check the constraints.** The intended method fits the limits, and no knowledge from later topics is needed. Say so if a simpler method also passes.
4. **Order** from direct use of the method to problems where the method must be recognised. Take LeetCode difficulty from the page; Algotester often shows none, so give your own "easy / medium / hard" and mark it "my estimate". No paid (Premium) problems.
5. **Solve it yourself** in the course's language and run it on the samples before writing the solution idea. You cannot submit without the student's account, so do not claim it was accepted.
6. **Do not copy the statement:** a link and one sentence in your own words. Leave full code off the page; the student can ask for it.

Balance: roughly equal numbers from both sites. If one has no good problem for a method, do not add a random one: use the other site and say in `<p class="note">` what was not found. If the lecturer assigns problems from Algotester or another judge, those come first.

Starting points on LeetCode (candidates: open and check each one): binary search `binary-search`, `search-in-rotated-sorted-array`; sorting `sort-an-array`, `merge-intervals`; stack `valid-parentheses`, `daily-temperatures`; queue `implement-queue-using-stacks`; linked lists `reverse-linked-list`, `merge-two-sorted-lists`; hashing `two-sum`, `group-anagrams`; heap `kth-largest-element-in-an-array`, `top-k-frequent-elements`; trees `binary-tree-inorder-traversal`, `validate-binary-search-tree`; graph traversal `number-of-islands`, `course-schedule`; shortest paths `network-delay-time`; spanning tree `min-cost-to-connect-all-points`; dynamic programming `climbing-stairs`, `coin-change`, `longest-increasing-subsequence`; greedy `jump-game`; strings `find-the-index-of-the-first-occurrence-in-a-string`.

## 6. Formulas

- All mathematics is LaTeX: `\( … \)` inline, `\[ … \]` on its own line; `$` does not work. Write `<` as `&lt;` and `&` in matrices as `&amp;`. Words inside a formula go in `\text{…}`.
- Long derivations: `aligned`, lines up to about 38 characters, or a "step, expression, reason" table.
- In JS, double the backslash: `'\\(x_1\\)'`. LaTeX does not work in `<option>`, `aria-label` or SVG; use Unicode there.
- **Ship KaTeX beside the page or inside it, not from a CDN:** an artifact page may block the CDN, and the student then sees raw code instead of formulas. The build below makes both variants.

## 7. Quizlet

`quizlet/tNN.txt`: one card per exam question. A line is `question<TAB>answer`. The answer is concise and ready to say aloud (1–4 sentences, up to about 350 characters): the point, the key condition or formula, a short example; not a plan and not "see section". Formulas in Unicode (`x₁`, `2ⁿ`, `∫`, `≤`), with no LaTeX, HTML or tabs inside. Add definition cards only on request. The build joins everything into `quizlet.txt`; to import it in Quizlet: Create → Import, Tab between term and definition, new line between cards.

## 8. Validating the sample page

Give the reviewer the page (360 and 1280 px), the lecture, the questions and this list. Each criterion gets a score from 1 to 10 and evidence with its place on the page.

1. Clarity for a beginner: terms explained, no step skipped.
2. Sequence and dosage: nothing used before it is explained; there is a short route.
3. Active recall: five steps for every method, with genuinely different data.
4. Exam fit: all questions word for word, problems for all methods, written up as on paper.
5. Examples: a figure or table wherever there is something to show; captions state a conclusion.
6. Correctness: **every** number, example, figure and lab step recomputed independently.
7. The user's requirements, and completeness against the lecture.
8. Phone and laptop.

**It passes** if the average is ≥ 8, no score is below 7 and there are no blocking problems. Always blocking: a mathematical error, a method without a practice problem, a problem with the same numbers as the example, a missing question. Report: score table → blocking → important → minor, each with a proposed fix.

## 9. Site code

Ready code is in this skill's `assets/site/` folder: `build.py` (build), `check.js` (browser check), `src/style.css`, `src/app.js` (page, figures, labs), `course.json` (title and topic list). Copy it to a working folder and add KaTeX:
```bash
cp -r SKILL_PATH/assets/site/. . && mkdir -p topics labs quizlet
npm pack katex@0.16.22 && tar xzf katex-0.16.22.tgz && mkdir -p katex/fonts \
 && cp package/dist/katex.min.{js,css} katex/ && cp package/dist/fonts/*.woff2 katex/fonts/
```
Fill in `course.json` (`lang`: interface language, `en` or `uk`; `exam`: a date `"YYYY-MM-DD"` or `null`; `p:1` a priority topic; `judge:1` for programming). For another interface language, add its strings to `UI` in `src/app.js` and `W` in `build.py`. `python3 build.py` creates `index.html` (publish it together with `katex/`), `single.html` (everything in one file) and `quizlet.txt`. `node check.js 3` checks topic 3; without a number, all topics. It needs playwright with Chromium; if that cannot be installed, go through the same requirements by eye and tell the user that no automatic check was run.

The design can change on request, but keep the light theme, contrast, 44 px tap targets and no sideways page scrolling.

## 10. Delivery

- Recompute every answer, example, exercise, figure and card with a script or a second method. Tell the user what you could not check. `check.js` does not see mathematics.
- `check.js` says `ALL OK`, and you have looked at the 360 and 1280 px screenshots: labels do not overlap, figures match their statements.
- Every exam question is on the site word for word; what the introduction promises is there.
- For programming: every Algotester and LeetCode link opened, the problem fits the topic, the solution idea checked with code.
- Publish `index.html` together with `katex/` as an artifact; if only one file is allowed, use `single.html`. After publishing, make sure formulas render instead of raw code; if you cannot open the page, ask the user to look. With no way to publish, hand over `single.html`; it works offline.
- Hand over `quizlet.txt` as a separate file.
- In the message: the link, what is covered, the assumptions made, lecture errors found. Update the same site rather than creating a new one.
