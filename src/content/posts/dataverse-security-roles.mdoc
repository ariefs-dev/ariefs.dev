---
title: "Security Roles in Dynamics 365: Who Can See and Do What"
description: "A beginner's guide to Dataverse security: business units, security roles, privileges and access levels, plus a first custom role for the Hello World app."
date: 2026-12-09
image: "/images/security-roles-hero.svg"
tags: ["security-roles", "dataverse", "dynamics-365", "power-platform", "model-driven-apps", "beginners"]
draft: false
---

So far in this series we've built a [Hello World app](/posts/hello-world-power-platform/) and given it a [Power Automate flow](/posts/first-power-automate-flow/) that posts to Teams. Everything worked, and there's a reason for that: in your developer environment, **you're the System Administrator**. You can see every row, change every setting, and nothing ever says no.

Real users don't get that. A salesperson should see their own opportunities but maybe not the whole company's. A support agent can update cases but shouldn't delete accounts. Someone from another region shouldn't see your region's pipeline. Deciding all of that is the job of **security roles**, and on real Dynamics 365 projects it's where a surprising amount of the work, and the bugs, end up.

It's not the most exciting topic in the series. It might be the most important one.

## The building blocks

Dataverse security comes down to a handful of pieces. Learn how they fit together and everything else is detail.

- **Users**: people (and app accounts) in the environment.
- **Business units (BUs)**: a tree that mirrors your organization: *Contoso → Sales → Sales Asia*. Every environment has one **root business unit**, and every user and team belongs to exactly one BU.
- **Teams**: groups of users. An *owner team* can own rows and hold roles, just like a user. A *Microsoft Entra group team* is linked to a group in Entra ID (formerly Azure AD), so membership follows that group automatically.
- **Security roles**: the actual permissions. A role is a big matrix of *what you can do* to each table and *how far that reaches*.
- **Ownership**: most tables are **user or team owned**, meaning every row has an *Owner*. That owner (and the owner's business unit) is what the access levels below are measured against.

The one-sentence version: **a security role says what you can do; business units and ownership decide which rows that applies to.**

## Reading the matrix: privileges × access levels

Open any security role and you'll see a grid. Each row is a table. Each column is a **privilege**:

| Privilege | Lets you… |
|---|---|
| **Create** | make new rows |
| **Read** | see rows |
| **Write** | edit rows |
| **Delete** | delete rows |
| **Append** | attach *this* row to another row (set its lookups) |
| **Append To** | let *other* rows attach to this one |
| **Assign** | give the row to another owner |
| **Share** | grant someone else access to a specific row |

Each cell then has an **access level**, which says *whose rows* the privilege covers:

| Access level | Covers rows owned by… |
|---|---|
| **None** | nobody |
| **User** | you (plus rows shared with you or your teams) |
| **Business Unit** | anyone in your business unit |
| **Parent: Child Business Units** | anyone in your BU or any BU below it |
| **Organization** | everyone |

So "Read: Business Unit" on Account means *you can see every account owned by someone in your business unit*. "Write: User" on Opportunity means *you can edit only the opportunities you own*. Once you can read one cell, you can read the whole grid.

### Append vs. Append To, the one that confuses everyone

In our app, a Greeting has a lookup to an Account. To set that lookup, the user needs:

- **Append** on **Greeting**: "I'm allowed to attach this greeting to something," and
- **Append To** on **Account**: "this account is allowed to have things attached to it."

Miss either one and the user gets an access error when they pick an account, even though they can see both rows perfectly well. When someone says "I can see it but I can't link it," check Append and Append To first.

## Rules that will save you hours

**Roles add up; they never take away.** If a user has two roles, they get the *highest* access from either one for every privilege. There's no "deny" in Dataverse security roles. If someone can do something they shouldn't, the fix is finding which role (or team) grants it, not adding a role that blocks it.

**Teams count too.** Roles assigned to a team apply to its members (for owner teams, how they apply depends on the team's settings). A user's real access is everything from their own roles *plus* every team they belong to. When access looks wrong, check teams before you blame the role.

**Start from Basic User, add small roles on top.** The built-in **Basic User** role covers the boring essentials every user needs to open apps and use common tables. Instead of building one giant custom role, give people Basic User plus a small role for *your* tables. Smaller roles are easier to understand and reuse.

**Copy, don't edit, Microsoft's roles.** Built-in roles like *Salesperson* get updated by Microsoft. If you need something similar, **copy** the role and change the copy.

**Apps are shared through roles too.** In a model-driven app, you pick which security roles can open it. If a user says "I don't see the app," that's usually the cause.

## Build it: a role for the Greetings app

Let's make a role for people who *use* the Greetings app but shouldn't run it: they can add greetings and edit their own, see everyone else's in their business unit, but not delete anything.

### 1. Create the role in your solution

In [make.powerapps.com](https://make.powerapps.com), open **Solutions → Hello World → New → Security → Security role**.

- **Name:** Greeting Contributor
- **Business unit:** your root business unit

Same rule as always: build it in the solution, and it moves to Test and Prod along with your tables, app and flow.

### 2. Set the Greeting privileges

Find **Greeting** in the list (switch the filter to *Custom tables* if it's long) and set:

| Privilege | Access level | Why |
|---|---|---|
| Create | User | can add greetings |
| Read | Business Unit | can see their team's greetings |
| Write | User | can edit only their own |
| Delete | None | nobody deletes in this role |
| Append | User | can set the Account lookup on their own greetings |
| Append To | User | lets other rows point at their greetings later |
| Assign | None | can't hand rows to someone else |
| Share | None | can't share rows one by one |

### 3. Let it see and link accounts

Find **Account** and set:

- **Read:** Business Unit, so the Account lookup has something to show
- **Append To:** Business Unit, so greetings can be linked to those accounts

Leave everything else on Account at **None**. This role is about greetings, not about managing accounts.

Save and publish.

### 4. Give the app to the role

Go to **Apps**, select **Hello World App**, choose **Share**, and add **Greeting Contributor** under the security roles that can use the app.

### 5. Assign it and test it

In the **Power Platform admin center**, open your environment → **Users**, pick a user, and use **Manage security roles** to give them **Basic User** and **Greeting Contributor**.

To test properly you need a **second user** who isn't an admin. Your own admin roles will always win, since roles only add up. If your tenant has another account you can use, sign in as that user in a private window and try:

- Add a greeting and link an account → **works**
- Edit your own greeting → **works**
- Edit a greeting someone else created → **read-only**
- Look for a delete button on a greeting → **not there**

If you only have one account, still build the role. Reading the matrix and predicting what it allows is most of the skill, and you'll do it on every project.

## How this connects to the last post

Remember the flow that posts to Teams? It doesn't run with the permissions of the user who created the greeting. A cloud flow runs as **whoever owns its connections**, usually the person who built it, or on real projects a service account. That's why a flow can read an account that the user who triggered it can't see.

This is useful (flows can do things on users' behalf) and also a classic security hole (flows can expose data that users can't access directly). When you review a flow, always ask: *whose permissions is this running with, and should it be?*

## Beyond roles: what you'll meet next

Security roles cover most of what you need. When they don't, these are the next tools:

- **Column security**: hide or lock individual columns (salary, national ID) using *column security profiles*, even from people who can read the row.
- **Sharing**: give one person access to one specific row, without changing their role. Great for exceptions, messy if it becomes the plan.
- **Access teams**: lightweight, per-row teams ("everyone working on this deal") without creating a full owner team for each.
- **Hierarchy security**: let managers see their direct reports' rows based on the manager field or a position hierarchy, without widening everyone's access.
- **Environment-level security**: who can even get into an environment, controlled by an Entra security group on the environment in the admin center.

A good rule of thumb: **design business units and roles first, add exceptions second.** If you find yourself sharing hundreds of rows by hand or creating a role per person, the structure underneath probably needs rethinking.

That's the security model. It's dry, but now when someone says "I can't see the record" or "why can they delete that?", you'll know where to look: the role matrix, the user's teams, and who owns the row.
