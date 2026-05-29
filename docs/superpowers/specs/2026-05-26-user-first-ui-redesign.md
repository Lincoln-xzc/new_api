# User-First UI Redesign

## Goal

Rework the default web UI into a simpler API gateway console for paying users. The first screen should answer four questions quickly:

- Is my account usable?
- What is my Base URL and API key status?
- Which models can I use, and how much do they cost?
- How much have I spent?

## Direction

Use the "User self-service console" direction from the visual mockup.

The ordinary user experience should prioritize:

- Overview
- API Keys
- Models and pricing
- Usage logs
- Wallet and plans
- Integration docs
- Profile

The admin experience remains available for admin roles, but it should feel separated from the ordinary user task flow.

## Navigation Changes

For standard users, simplify the sidebar:

- Overview
- API Keys
- Models
- Usage Logs
- Wallet
- Docs
- Profile

Hide Playground and generic Chat from standard users by default. They are developer/testing tools, not core API gateway workflows.

For admins, keep the management entries:

- Channels
- Models Management
- Users
- Subscription Management
- Redemption Codes
- System Settings

Admin entries should stay grouped separately from user self-service entries.

## Dashboard Changes

Replace the default user dashboard emphasis with a compact operational overview:

- Remaining balance
- Used amount
- Enabled API keys
- Available model count
- Base URL copy action
- "Create API Key" primary action
- Recent usage summary
- Integration quick start

Do not make a marketing-style landing page inside the app. The authenticated first screen should be a usable console.

## Models Page

The user-facing model page should be closer to a catalog:

- Model name
- Provider/vendor
- Group availability
- Context size where available
- Capability tags
- Price or ratio

Admin model configuration should remain under the admin management area.

## Wallet And Plans

Wallet should distinguish:

- Balance top-up
- Subscription plans
- Current group/plan
- Recharge history

If no subscription plans exist, the UI should make that state clear for admins during setup and avoid confusing blank space for users.

## Visual Style

Use a restrained SaaS console style:

- Clean white/neutral surfaces
- Tight spacing
- Fewer decorative effects
- Small icon + text navigation
- Dense but readable cards and tables
- 8px-or-less card radius unless existing primitives require otherwise

Avoid hero layouts, decorative blobs, oversized marketing typography, and parameter-heavy model tuning surfaces for normal users.

## Scope

First implementation pass:

- Update sidebar information architecture and labels.
- Hide Playground and Chat for ordinary users by default.
- Add or adapt a user-first dashboard overview.
- Add a docs/integration entry in the authenticated console.
- Keep admin routes intact and role-gated.
- Preserve existing backend APIs.

Out of scope for this first pass:

- Rebuilding every admin table.
- Changing billing math.
- Changing provider/channel routing.
- Adding profit accounting.

## Verification

Verify with:

- Frontend typecheck/build.
- In-browser screenshots for standard user and admin user.
- Standard user should not see admin management entries.
- Standard user should not see Playground by default.
- Admin should still see management entries.

