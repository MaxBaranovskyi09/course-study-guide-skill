# Course study guide skill

[Українською](README.uk.md)

A skill for Claude that turns your lectures and exam questions into an interactive study-guide website, so you can prepare for an exam from one place. It works for calculus, linear algebra, algorithms and data structures, probability, physics and other courses.

## What you get

Each exam topic becomes one page:

1. **Start with the basics:** the topic explained from scratch.
2. **Theory:** definitions, methods and step-by-step examples with figures and tables.
3. **Review in 15 minutes:** a short summary for the night before.
4. **Interactive labs:** run a method step by step and check yourself.
5. **Exam questions:** your lecturer's questions with an answer plan and a full answer.
6. **Practice problems:** three levels, with hints and worked solutions.

You also get a file of Quizlet cards for the exam questions. For programming courses, each topic includes matching problems from [Algotester](https://algotester.com) and [LeetCode](https://leetcode.com).

The site has a light theme, works on phones and laptops, and shows formulas in LaTeX.

## Install

There are two versions. They do the same job, so install only one.

| Version | Install file | Source |
|---|---|---|
| English | [course-study-guide.skill](dist/course-study-guide.skill) | [skills/course-study-guide](skills/course-study-guide) |
| Ukrainian | [metodychka-predmeta.skill](dist/metodychka-predmeta.skill) | [skills/metodychka-predmeta](skills/metodychka-predmeta) |

**claude.ai:** download the `.skill` file and upload it where you manage skills in the settings.

**Claude Code:** copy the skill folder into your skills folder:

```bash
git clone https://github.com/MaxBaranovskyi09/course-study-guide-skill
mkdir -p ~/.claude/skills
cp -r course-study-guide-skill/skills/course-study-guide ~/.claude/skills/
```

## Use

Start a new chat, attach your lectures and the list of exam questions, and write, for example:

> Make a study guide for calculus from these lectures. The exam has a written and an oral part.

Claude builds one sample topic first, reviews it for learning effectiveness, and fixes it until it passes. Then it writes the remaining topics. Look through the sample before the rest is written: changes are cheapest at that point.

No list of exam questions? Claude will draw one up from the lectures and tell you it did.

## Good to know

- Claude can make mistakes. The skill tells it to recompute every answer, but compare important results with your lectures.
- The site code was tested on short sample topics in calculus, linear algebra and sorting, at phone and laptop widths. The skill has not been run on a full course yet.
- The automatic page check needs Node.js and Playwright with Chromium. Building the site needs Python 3, plus npm to download [KaTeX](https://katex.org).

## Repository layout

```
skills/<name>/SKILL.md      instructions for Claude
skills/<name>/assets/site/  site code: build, browser check, styles, figures and labs
dist/                       ready-to-install .skill files
pack.sh                     rebuilds dist/
```

The site code is the same in both versions except for `course.json`, so change it in both, then run `./pack.sh`.
