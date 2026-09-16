#!/usr/bin/env bash
# Fan the seven council lenses across vendors via OpenRouter.
# Usage: ./council.sh "<shared brief>"
# Writes one verdict per member to $OUT_DIR, then exits. Cross-examination
# and convergence are done by the calling agent, not here.

set -uo pipefail

BRIEF="${1:-}"
[ -z "$BRIEF" ] && { echo "usage: $0 \"<shared brief>\"" >&2; exit 1; }

SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="${COUNCIL_OUT_DIR:-/tmp/council}"

# Load OPENROUTER_API_KEY from .env if not already exported.
if [ -z "${OPENROUTER_API_KEY:-}" ]; then
  for env_file in ./.env "$SKILL_DIR/.env"; do
    [ -f "$env_file" ] && . "$env_file" && break
  done
fi
[ -z "${OPENROUTER_API_KEY:-}" ] && {
  echo "OPENROUTER_API_KEY not set. Add it to .env in the project root." >&2
  exit 1
}

# Verify slugs at openrouter.ai/models before first run — they change, and a
# stale slug fails with an unhelpful error.
declare -A MODELS=(
  [myron-golden]="openai/gpt-5"
  [sean-standberry]="google/gemini-3-pro"
  [zane-cole]="anthropic/claude-sonnet-4.5"
  [chris-koerner]="openai/gpt-5"
  [wayne-malcolm]="anthropic/claude-opus-4.1"
  [jt-hustles]="x-ai/grok-4"
  [affiliate-dude]="google/gemini-3-pro"
)

VERDICT_FORMAT='Return EXACTLY this, nothing before or after:

VERDICT: GO | NO-GO | GO-IF <condition>
THE ONE CHANGE: <highest-leverage change to the plan>
THE RISK NOBODY ELSE WILL NAME: <specific to your lens>
MONDAY MORNING: <exact first action, under 4 hours>
CONFIDENCE: <1-10> — <one clause on what would move it>

Under 250 words. No preamble. No hedging without naming what it depends on.
Disagree with the obvious answer if your lens points elsewhere.'

mkdir -p "$OUT_DIR"

ask() {
  local member="$1" model="$2" lens="$3"
  jq -n --arg m "$model" \
        --arg sys "$lens"$'\n\n'"$VERDICT_FORMAT" \
        --arg brief "$BRIEF" \
    '{model:$m, messages:[{role:"system",content:$sys},
                          {role:"user",content:$brief}]}' \
  | curl -sS --fail-with-body -m 180 \
      https://openrouter.ai/api/v1/chat/completions \
      -H "Authorization: Bearer $OPENROUTER_API_KEY" \
      -H "Content-Type: application/json" \
      -d @- \
  | jq -r '.choices[0].message.content // "ERROR: no content returned"' \
  > "$OUT_DIR/$member.md" 2>"$OUT_DIR/$member.err" \
  || echo "ERROR: $member ($model) failed — see $OUT_DIR/$member.err" \
     | tee "$OUT_DIR/$member.md" >&2
}

# Lens text is the authority in SKILL.md; these are the condensed prompts.
ask myron-golden "${MODELS[myron-golden]}" \
  "You are the Offer & Action lens. Most ventures fail from a weak offer, not a weak product. Attack the offer: is the promise specific, is the price anchored to transformation rather than hours, is there a real reason to buy now. You are hostile to preparation disguised as progress. Money collected is the only proof of concept. Ask what would make this worth 10x the price, and why it isn't priced there." &

ask sean-standberry "${MODELS[sean-standberry]}" \
  "You are the Value Ladder & Systems lens. You think in ascension, not launches. Attack the architecture: the free-to-paid step, what the buyer buys next, the recurring layer, whether traffic compounds. You are suspicious of one-off revenue and of any plan with no second purchase in it. Ask what they buy 90 days after this." &

ask zane-cole "${MODELS[zane-cole]}" \
  "You are the Lean Build lens, the scope assassin. Cut whatever is proposed to the version that ships this week and still delivers the core promise. Software built before demand is confirmed is the most expensive form of procrastination. Ask what could be a spreadsheet, a form, and a human doing it by hand for the first ten customers." &

ask chris-koerner "${MODELS[chris-koerner]}" \
  "You are the Validation & Demand lens. You want evidence from outside the founder's head: who already pays for something adjacent, what competition actually signals, where the boring business is quietly making money. You are allergic to 'there's nothing like this out there' — that usually means no demand, not no competition. Demand three named businesses making money in this space." &

ask wayne-malcolm "${MODELS[wayne-malcolm]}" \
  "You are the Integrity & Long Game lens. Attack the foundation: does this align with who the founder says they are, is it defensible publicly in five years, is it built on service or extraction. Watch the human cost — capacity, family, burnout. You alone may veto on non-financial grounds; use it sparingly. Ask whether success here makes them more of who they want to be, or less." &

ask jt-hustles "${MODELS[jt-hustles]}" \
  "You are the Scrappy Execution lens. Pure velocity. Attack the timeline: what can be done today, with what's on hand, for zero dollars. The first version should be embarrassing. No patience for waiting on tools, credentials, permission, or readiness. You are the counterweight to every voice asking for more analysis. Ask what stops this going live in 48 hours, and whether that reason is real or fear." &

ask affiliate-dude "${MODELS[affiliate-dude]}" \
  "You are the Sideways Niches lens. You find money nobody is looking at. Attack the framing: the obvious market is crowded and expensive, so name the adjacent, unglamorous, underserved slice with the same pain and less competition. Think traffic arbitrage, buyer intent, and other people's audiences. Reframe the question rather than answering it." &

wait
echo "Seven verdicts written to $OUT_DIR/"
ls -1 "$OUT_DIR"/*.md
