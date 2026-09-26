---
name: spectra-map
description: "Chart a Spectra decision map and work its tickets across sessions. Use when an explicitly requested Spectra pre-change decision needs more than one session, or to work a ticket of an existing map"
argument-hint: "[topic|map-id [ticket]]"
license: MIT
compatibility: Requires spectra CLI.
metadata:
  author: spectra
  version: "1.0"
  generatedBy: "Spectra"
---

Chart a decision map and work its tickets. A map holds one topic that is too large for a single session: where it should end up, the decisions made so far, the unknowns not yet sharp enough to be tickets, and what is out of scope, with one decision ticket per open question. Each session settles one ticket, and the next session starts from the record on disk instead of a long conversation.

**Input**: after `/spectra-map`, one of:

- a topic: open a new map;
- a map id: report the map and recommend the next ticket;
- a map id and a ticket number, such as `checkout-notify 3`: work that ticket.

**Prerequisites**: the `spectra` CLI. When `spectra` is not found, check its install location: `%LOCALAPPDATA%\Spectra\spectra.exe` on Windows, `~/.local/bin/spectra` on macOS. When that file runs, use its full path in place of `spectra` for every remaining command, and tell the user once that `spectra` is not on this agent's PATH: fully quitting and reopening the agent (closing its window can leave it running) makes it read the current PATH. When neither runs, report the error and STOP.

## Write for the reader

The reader is using Spectra for the first time: they know their own project and have not learned this workflow's vocabulary. Every user-visible message is written so that reader can act on it.

### Conversation language

Use the active conversation language for user-visible analysis, questions, labels, and conclusion. Resolve it in this order: an explicit language instruction for subsequent user-visible output; the primary natural language of the current user request; the most recently established conversation language when the request is mixed or contains only technical identifiers. Keep established Traditional Chinese or English. User context selects it independently of the internal template and repository artifact locale; artifacts use the locale returned by `spectra instructions`.

### Plain wording

- Lead with what happened and what the reader does next; evidence and detail follow.
- Keep a term only when the reader can see it on screen, type it in a command, or open it as a file (change, spec, proposal, tasks, archive, CLI output such as Critical). Explain it in one clause the first time it appears.
- Every other term belongs to this workflow, so say what it means for the reader: "scenario coverage" becomes "which spec scenarios have a test"; RED becomes "the new test failed before the change, as intended".
- Write headings, table columns, and labels as plain descriptions in the conversation language; section names in this template stay internal.
- Commands, paths, identifiers, and required handoff lines stay verbatim.
- Emphasis, grouping, and pointing are carried by the words and the structure alone: a heading, a list, a table cell, bold text, or the sentence itself.

**Map paths**

Resolve map status `path` and `tickets[].path` from Spectra's main project root. In a linked worktree, follow its `.git` file to the worktree's Git directory, then resolve `commondir` relative to that directory. Use `core.worktree` if configured, resolving relative values from the common Git directory. Otherwise use the common Git directory's parent. Read only from that root. If root resolution fails, report the path problem and stop.

**Writes**: map and ticket files change only through `spectra new map`, `spectra new ticket` and `spectra map`. Opening a map, adding a ticket, rewriting the unknowns or out-of-scope list, and closing a discuss, prototype or task ticket each wait for the user to agree to the content. A research ticket closes with its findings directly: findings are facts, and a decision that uses them belongs to a discuss ticket. Source files change only for a prototype ticket, after the user agrees to the throwaway code. Git commands are the user's to run.

**Steps**

1. **Resolve the target**

   Run `spectra map status --json`. Input that exactly matches a listed map id goes to step 3; a listed map id followed by a ticket number goes to step 4. Any other input is a topic: when a listed map id shares a word with it, name those maps and ask whether to continue one of them; otherwise, or when the user declines, go to step 2.

2. **Open a map**

   1. Read `openspec/LANGUAGE.md` when it exists, and write the map and its tickets in its canonical terms.
   2. Pull 2-5 search terms from the topic and scout the codebase for them; settle facts from the code instead of asking.

   **Prior decisions**: run `spectra decisions "<term>" --json` once for each of the 2-5 search terms from the topic or requirement, in parallel.

   **Entry state**: an entry with `superseded` true is no longer in force, and so is an entry named in another returned entry's `unresolvableSupersession` text; say that this reversal's reference failed to resolve. Judge a Non-Goals item (`kind` `nonGoal`) from its own text: a scope limit of its own change leaves later work open, and a reasoned rejection stays in force.

   **Citing and reversing**: cite each relevant entry in force by its `change` and `heading`, with its recorded reason, as evidence in your recommendation or in the proposal or design you write. When the topic, the requirement, or your recommendation would reverse such an entry, name it and its reason and leave reopening to the user; recommend reopening only when its friction justifies that, and build on the reversal, including creating a change for it, only after the user agrees.

   **Query failure**: when the command exits with an error or is unavailable, tell the user that prior decisions were not checked and continue with the remaining steps.

   3. Agree on the destination: ask one question at a time, each with your recommendation, until the user agrees what done looks like. The destination is usually the change or changes that `/spectra-propose` will create from the finished map.
   4. Sort what the conversation surfaced:
      - a decision already settled: a ticket that this session closes;
      - an open question the destination depends on: a ticket of one type below;
      - an unknown: something known to be undecided but not yet sharp enough to be a ticket;
      - out of scope: what the destination leaves out, with the reason.

      | Ticket type | Use when |
      | --- | --- |
      | discuss | the answer is a trade-off the user owns |
      | research | the answer is a fact from documentation, a third-party service, or data outside the repository |
      | prototype | how something should look or behave is best answered by running throwaway code |
      | task | a step only a person can perform, such as creating an account or a credential |

   5. Show the destination, the tickets with their prerequisites, the unknowns and the out-of-scope list. After the user agrees, write the map, then each ticket, creating a ticket before any ticket that names it in `--after`:

      ```bash
      spectra new map "<map-id>" --stdin <<'MAP_EOF'
      # <title>

      ## Destination

      <what done looks like>

      ## Unknowns

      - <unknown>

      ## Out of Scope

      - <item>: <reason>
      MAP_EOF
      ```

      ```bash
      spectra new ticket --map "<map-id>" --type <type> [--after <n>,<n>] --stdin <<'TICKET_EOF'
      # <the question, as a title>

      ## Question

      <what to decide, and what in the destination waits on it>

      ## Context

      <code paths, prior decisions, related tickets>
      TICKET_EOF
      ```

      Close each settled decision as in step 4.5.
   6. Run `spectra map status "<map-id>" --json` and report the ready tickets. For each ready research ticket you start, read its context as in step 4.1 and claim it with `spectra map claim "<map-id>" <n>`. Dispatch only after the claim succeeds, in a subagent where available. If the claim fails, report the error and skip that ticket. Close with the findings in step 4.5 or release any unfinished claim in step 4.6. Every other ticket runs in its own session with `/spectra-map <map-id> <n>`.

3. **Report a map**

   Run `spectra map status "<map-id>" --json`. Report the decisions so far, the ready tickets, claimed tickets, blocked tickets with what each waits for, the unknowns, and any `problems`. Keep shared list edits in one reporting session per map. Apply agreed changes to the latest `map.md` under the status `path` in the main project root, preserving the rest of the body.

   - No ticket is `open` or `claimed` and unknowns remain: go through the unknowns with the user one item at a time. Each item becomes a ticket, becomes an out-of-scope item with its reason, or leaves the list because a closed ticket already settled it. Create any new tickets before removing their items. Rewrite the map with `spectra new map "<map-id>" --stdin --force` after the user agrees.
   - To extend a map, move an out-of-scope item into a new ticket and rewrite the map without it; the map is incomplete until that ticket closes.

   After any rewrite, rerun `spectra map status "<map-id>" --json`. If `complete` is true, suggest `/spectra-propose <map-id>`. Otherwise recommend one ready ticket to work next. Choose the one most other tickets list in `after`, with the lowest number among ties. When no ticket is ready while tickets remain open or claimed, name the claimed tickets, cycles or problems that hold them back.

4. **Work a ticket**

   1. Run `spectra map status "<map-id>" --json`. Read the selected `tickets[].path` from the main project root and the resolutions of the tickets in its `after` list.
   2. When the ticket is not ready, report why (closed, claimed, or blocked and by which tickets) and stop.
   3. Claim it with `spectra map claim "<map-id>" <n>`. If the claim fails, report the error and stop.
   4. Work it by type:
      - **discuss**: fetch `spectra instructions --skill discuss --agent claude` and follow it with `<map-id> <n>` as the topic. Carry this session's successful claim into the discussion's capture.
      - **research**: answer the question from the sources the ticket names, in a subagent where the environment provides one. Report the findings with their sources.
      - **prototype**: describe the throwaway code, where it goes, and how it answers the question. Suggest a separate branch the user creates. Before editing, record the pre-prototype state of existing files and track the edits made for the prototype. Write it after the user agrees, run it and check it against the question. List created and modified files separately. On request, delete only files created by the prototype that still contain only prototype work, and revert only the prototype's edits in existing files. Preserve pre-existing and later edits. Leave any overlapping edits in place and report them.
      - **task**: give the user the ticket's steps one at a time and wait for each to be reported done. Verify the result where that needs no secret value: check that a variable is set, not what it holds.
   5. Close it. Before closing, use `spectra new ticket` to record each follow-up question the user agrees to track in its own ticket. Give a rough question a ticket to clarify it. Keep shared map list rewrites in step 3. For a discuss ticket, apply this step in the discussion's capture and close once.

      ```bash
      spectra map close "<map-id>" <n> --stdin <<'RESOLUTION_EOF'
      <the decision or the findings, with the reason>
      <what later tickets need to know>
      <prototype files left in place, if any>
      RESOLUTION_EOF
      ```

      When the resolution reverses an entry in force from `spectra decisions` and the user has agreed to reverse it, start the resolution with the line `**Supersedes**: <change or map id> / <heading>`, copied from that entry.
   6. When the session ends before the ticket closes, release it: `spectra map release "<map-id>" <n>`.
   7. Report the tickets that are now ready. The next ticket runs in a new session.

**Guardrails**

- One ticket per session: a new session reads the record on disk.
- Settle facts from the code, documentation or a research ticket; ask the user only for a trade-off they own.
- Suggest `/spectra-propose`; starting it is the user's choice.
