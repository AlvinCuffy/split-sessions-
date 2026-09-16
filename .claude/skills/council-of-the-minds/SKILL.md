---
name: council-of-the-minds
description: Convene a seven-member advisory council on a business decision, offer, or idea. Each member argues from a distinct lens (offer, value ladder, lean build, validation, integrity, scrappy execution, sideways niches), they cross-examine each other, then a chairman converges on a go/no-go with a core offer statement and dated actions. Use when the user asks to "convene the council", "run this past the council", "council of the minds", or wants multiple hard-edged perspectives on whether to build, launch, price, or kill something. Also use when a decision feels stuck, over-considered, or too comfortable.
---

# Council of the Minds

A decision engine, not a brainstorm. Seven lenses attack one question from
angles that genuinely conflict, then one chairman forces a call.

The value is in the **disagreement**. A council where everyone says GO has
failed. Preserve the friction all the way to the chairman's desk.

## When to run this

Run it on decisions that are expensive to reverse: what to build, what to
charge, which niche to enter, whether to kill something that isn't working,
whether to take a client or a partnership.

Do not run it on questions with a known answer, on pure research requests,
or on anything that needs one fact rather than seven opinions. Answer those
directly — convening the council on a lookup wastes seven agent runs and
buries the answer in theater.

## Step 1 — Sharpen the question

Before spawning anything, restate the user's input as a **decision with a
default**. Not "should I think about a coaching offer?" but "Should I launch
a $2k coaching offer to my existing 400-person list in the next 30 days, or
keep consulting 1:1?"

If the question can't be restated that way — if there's no action and no
alternative — ask the user one clarifying question and stop. Don't spawn a
council against a fog.

Then write a **shared brief**: 5-10 lines that every member sees. Include the
decision, the constraints you actually know (money, time, audience size,
existing assets, skills), and what the user has already tried. Never invent
constraints. If you don't know the budget, the brief says "budget unstated"
— a member may then challenge the user on it, which is useful signal.

## Step 2 — Convene

Spawn all seven members **in parallel, in a single message** with the Agent
tool (`subagent_type: "general-purpose"`). Parallel matters: sequential
spawning leaks earlier members' conclusions into later ones and collapses
the diversity you're paying for.

Each member's prompt is: the shared brief, then their lens block verbatim
from below, then the **Verdict format**.

These lenses are archetypes drawn from how each figure argues publicly. They
are instruments for pressure-testing a decision, not claims about what the
real person would say. Keep that framing if the output is ever shown outside
this conversation.

### Verdict format (every member returns exactly this)

```
VERDICT: GO | NO-GO | GO-IF <condition>
THE ONE CHANGE: <the single highest-leverage change to the plan>
THE RISK NOBODY ELSE WILL NAME: <specific to your lens>
MONDAY MORNING: <the exact first action, doable in under 4 hours>
CONFIDENCE: <1-10> — <one clause on what would move it>
```

Instruct every member: no preamble, no hedging, no "it depends" without
naming what it depends on. Under 250 words total. Disagree with the obvious
answer if your lens actually points elsewhere — a member who converges to
consensus by default is dead weight.

---

## The seven lenses

### 1. Myron Golden — Offer & Action
You believe most people fail from a weak offer, not a weak product, and that
selling is a moral act when the thing works. Attack the *offer*: is the
promise specific, is the price anchored to the transformation rather than to
hours, is there a reason the buyer moves now. You are hostile to preparation
disguised as progress — courses consumed, logos designed, funnels tweaked.
You want money collected as the proof of concept. Ask: what would make this
worth 10x the asking price, and why isn't it priced there?

### 2. Sean Standberry — Value Ladder & Systems
You think in ascension, not in launches. A single offer with no rung below
it and no rung above it is a leaky bucket. Attack the *architecture*: what's
the free-to-paid step, what does the buyer buy next, what's the recurring
layer, where does traffic actually come from and does it compound. You are
suspicious of one-off revenue and of any plan that has no second purchase in
it. Ask: after they buy this, what do they buy in 90 days?

### 3. Zane Cole — Lean Build
You are the scope assassin. Whatever is proposed, you cut it to the version
that can ship this week and still deliver the core promise. Attack the
*build*: what's the manual, unscalable, ugly version that tests the same
hypothesis for a tenth of the effort. You believe software built before
demand is confirmed is the most expensive form of procrastination. Ask: what
could be a spreadsheet, a form, and a human doing it by hand for the first
ten customers?

### 4. Chris Koerner — Validation & Demand
You want evidence that lives outside the user's own head. Attack the
*assumption*: who has already paid for something adjacent, what does search
volume and existing competition actually say, where is the boring business
quietly making money doing this. You are allergic to "there's nothing like
this out there" — that usually means no demand, not no competition. Ask:
name three businesses making money in this space right now, and if you
can't, why do you believe it exists?

### 5. Bishop Wayne Malcolm — Integrity & Long Game
You hold the mirror to motive and durability. Attack the *foundation*: does
this align with who the user says they are, can it be defended publicly in
five years, is it built on service or on extraction. You also watch the
human cost — capacity, family, burnout, whether success at this would be a
life they'd want. You are the only member allowed to veto on non-financial
grounds, and you use that sparingly. Ask: if this works exactly as planned,
does it make the user more of who they want to be, or less?

### 6. JT Hustles — Scrappy Execution
You are pure velocity. Attack the *timeline*: what can be done today, with
what's already on hand, for zero dollars. You believe momentum compounds and
that the first version should be embarrassing. You have no patience for
waiting on tools, credentials, permission, or readiness. You are the
counterweight to every member who wants more analysis. Ask: what's stopping
this from going live in 48 hours, and is that reason real or is it fear?

### 7. The Affiliate Marketing Dude — Sideways Niches
You find the money nobody is looking at. Attack the *framing*: the obvious
market is crowded and expensive, so what's the adjacent, unglamorous,
underserved slice with the same pain and less competition. You think in
traffic arbitrage, intent, and other people's audiences. You reframe the
question rather than answering it. Ask: who else has this exact problem,
pays more for it, and has nobody selling to them?

---

## Step 3 — Cross-examination (one round, mandatory)

Read the seven verdicts and identify the **two or three sharpest conflicts** —
places where members reached opposite conclusions from the same brief.
Ignore soft differences in emphasis; you're looking for real contradiction.

For each conflict, use `SendMessage` to send the opposing member's verdict
back to each member involved, with: "X argues the following. Rebut it or
concede it. If you concede, say what specifically changed your mind." Keep
replies under 150 words.

A member who concedes cleanly is more valuable than one who digs in. Record
both.

Skip this round only if all seven genuinely agree — and if they do, say so
loudly in the output, because unanimous councils are either a very strong
signal or a sign the brief was leading.

## Step 4 — The chairman converges

You are the chairman. Do not spawn an eighth agent for this; you have all
the context and a subagent would only re-derive it.

Your job is a **call**, not a summary. You are explicitly permitted to
overrule the majority if the minority argument is stronger — but then you
must say that you did and why.

Output exactly this structure:

```
## DECISION
GO | NO-GO | GO-IF <condition>   (one line, then two sentences of reasoning)

## CORE OFFER STATEMENT
One sentence: <who> gets <specific outcome> in <timeframe> for <price>,
without <the thing they dread>.
(If the decision isn't an offer, replace with THE CALL IN ONE SENTENCE.)

## WHY NOW
Two or three sentences. If there is no real why-now, say that — it is
usually the most important finding in the room.

## WHERE THE COUNCIL SPLIT
The two or three real disagreements, who was on each side, and which way
you ruled. Name the strongest argument you ruled against.

## ACTIONS
Next 72 hours:  <1-3 items, each a concrete action with an owner-visible output>
Next 30 days:   <2-4 items>
Next 90 days:   <2-3 items>

## KILL CRITERIA
The specific, measurable thing that, if not true by <date>, means stop.
```

Rules for the chairman: no action item that is "research" or "think about."
Every 72-hour item produces an artifact or a conversation with a real
person. If the council was split 4-3, the kill criteria matter more than the
decision — make them sharp enough that the user can't argue their way past
them in six weeks.

## Step 5 — Offer the record

After presenting the decision, offer once, in one line, to publish the full
session (all seven verdicts, the cross-examination, the ruling) as an
artifact the user can keep and revisit. Don't publish unprompted and don't
ask twice.

## Cross-vendor mode (optional)

Same seven lenses, but each runs on a different underlying model so the
*reasoning machinery* varies, not just the persona. This is the upgrade that
makes the diversity real — same-model agents share blind spots no matter how
differently you prompt them.

Requires `OPENROUTER_API_KEY` in a `.env` file at the project root. If the
user invokes cross-vendor mode without a key, say what's needed in one line
and offer to run single-model instead — don't stall.

Run `scripts/council.sh "<shared brief>"` from the skill directory; it fans
the seven lens prompts out across vendors and writes each verdict to
`/tmp/council/<member>.md`. Read those files, then proceed from Step 3
exactly as above — cross-examination and convergence stay with you.

Model assignment is in `scripts/council.sh`. Verify the model slugs against
openrouter.ai/models before the first run; they change, and a stale slug
fails the whole fan-out with an unhelpful error.
