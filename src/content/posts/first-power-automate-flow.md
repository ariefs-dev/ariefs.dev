---
title: "Your First Power Automate Flow: Make the Hello World App Talk Back"
description: "A beginner's guide to Power Automate for Dynamics 365: what flows are, how Dataverse triggers work, and a first flow that posts to Teams when a row is created."
date: 2026-12-09
image: "/images/first-power-automate-flow-hero.svg"
tags: ["power-automate", "power-platform", "dynamics-365", "dataverse", "automation", "beginners"]
draft: false
---

In the [last post](/posts/hello-world-power-platform/) we built a tiny model-driven app: a **Greeting** table, a lookup to **Account**, a form, a view, and an app to put them in. It works, but it just sits there. You add a row, and nothing happens unless someone opens the app and looks.

That's the moment most newcomers meet **Power Automate**. Sooner or later someone asks "can it email me when…?" or "can it tell the team when…?", and the answer is almost always a flow.

This post covers what Power Automate is, the few concepts that make flows click, and a real flow you can build on top of the Greetings app in about twenty minutes.

## What Power Automate actually is

Power Automate is the **"when this happens, do that"** layer of the Power Platform. You pick a **trigger** (something that starts the flow), then add **actions** (things it does), and Power Automate runs them for you in the cloud.

It talks to hundreds of services through **connectors**: Dataverse, Outlook, Teams, SharePoint, Excel, SQL, plus lots of third-party apps. If Dataverse is where your data lives, connectors are how your data reaches everything else.

There are a few kinds of flows. You'll mostly care about the first one:

| Type | Starts when… | Typical use |
|---|---|---|
| **Automated cloud flow** | Something happens (a row is created, an email arrives) | Notifications, syncing data, approvals |
| **Instant cloud flow** | Someone presses a button | "Send this record to finance" |
| **Scheduled cloud flow** | A timer fires | Daily summaries, nightly cleanups |
| **Desktop flow** | Called by a cloud flow or run by hand | Automating old desktop apps that have no API (RPA) |
| **Business process flow** | A user works through a record | The stage bar on top of a Dynamics 365 Opportunity |

That last one confuses everyone at first. A **business process flow** isn't automation in the "do it for me" sense. It's the guided stage bar (*Qualify → Develop → Propose → Close*) you see across the top of records in Dynamics 365 Sales. It lives under Power Automate for historical reasons. Just know it exists and that it's a different beast.

## Four ideas that make flows click

**1. Triggers decide everything.** A flow does nothing until its trigger fires. For Dynamics 365 work, the trigger you'll use most is the Dataverse connector's **"When a row is added, modified or deleted."** Get comfortable with its settings (change type, table, scope, and especially *Select columns* and *Filter rows*). They decide when your flow runs and how often.

**2. Dynamic content is how data flows between steps.** Every step produces outputs, and later steps can use them. When you click into a field, the designer offers a list of values from earlier steps: the new row's Message, its Created On, and so on. That's dynamic content. Under the hood it's an **expression** like `triggerOutputs()?['body/hw_message']`, and once you're comfortable you can write those directly.

**3. Lookups give you an ID, not a name.** This one catches everyone. When a Greeting row triggers your flow, its Account column arrives as a GUID like `3f2b…c91a`, not "Contoso". To get the account's name you add a **Get a row by ID** step. Remember that and you'll skip an hour of confusion.

**4. Flows are asynchronous.** A flow runs *after* the row is saved, usually within seconds, sometimes longer. It can't stop a save or show the user an error on the form. If you need "block this save if X," that's a job for a business rule, a real-time workflow, or a plug-in, not a flow. This is one of the most common design mistakes beginners make, so learn it early.

## Build it: a flow that talks back

The goal: **when someone adds a Greeting marked as a favorite, post a message to Teams saying which account it's for.**

You'll need the Hello World solution and the Greeting table from the [previous post](/posts/hello-world-power-platform/), and access to Microsoft Teams with the same account. No Teams? Use Outlook's **Send an email (V2)** action instead. Everything else is the same.

### 1. Create the flow inside your solution

Go to [make.powerapps.com](https://make.powerapps.com), check you're in your developer environment, and open **Solutions → Hello World**.

Then **New → Automation → Cloud flow → Automated**.

Creating the flow *inside the solution* matters, for the same reason as last time: the flow, and the **connection references** it uses, travel with the solution when you move it from Dev to Test to Prod. Flows created from the Power Automate home page land in "My flows," outside any solution, and moving them properly later is a pain.

Name it *Greeting – notify on favorite* and pick the trigger **When a row is added, modified or deleted** (Microsoft Dataverse).

### 2. Configure the trigger

- **Change type:** Added
- **Table name:** Greetings
- **Scope:** Organization (fire for anyone's rows, not just yours)

Open the advanced options and set:

- **Filter rows:** `hw_isfavorite eq true`

That's an OData filter, and it's worth getting used to. With it, the flow only runs for favorite greetings. Without it, the flow runs for *every* new greeting and then checks the condition, which wastes runs and fills your history with noise. Filtering in the trigger is the habit of someone who's been burned by run limits before.

> The column names here use the logical (schema) name, `hw_isfavorite`, not the display name "Is Favorite". You can find logical names in the table's **Columns** list. This is where the publisher prefix from the last post shows up again.

### 3. Look up the account

Add an action: **Get a row by ID** (Microsoft Dataverse).

- **Table name:** Accounts
- **Row ID:** pick *Account (Value)* from dynamic content. Its expression looks like `triggerOutputs()?['body/_hw_account_value']`.

This is idea #3 in practice: the trigger gave us an ID, and now we turn it into a full account record.

There's one catch. In our app, Account isn't required, so a greeting might not have one, and *Get a row by ID* fails when the ID is empty. For a first flow, just pick an account every time you test. Later you can wrap this step in a **Condition** that checks the ID isn't empty. That's a good first exercise in branching.

### 4. Post to Teams

Add an action: **Post message in a chat or channel** (Microsoft Teams).

- **Post as:** Flow bot
- **Post in:** Chat with Flow bot (or a channel, if you have a test team)
- **Recipient:** your own email
- **Message:** mix plain text with dynamic content, e.g.

> ⭐ New favorite greeting: **[Message]** — for **[Account Name]**

Here *[Message]* comes from the trigger and *[Account Name]* comes from the **Get a row by ID** step. Seeing two different steps feed one message is the moment dynamic content really makes sense.

Save the flow.

### 5. Test it

Click **Test → Manually**, then switch to your Hello World app and add a new greeting: `Halo, Dunia`, *Indonesian*, **Is Favorite = Yes**, any account. Save.

Within a few seconds, Flow bot should message you in Teams. 🎉

Now add one more greeting with **Is Favorite = No**. Nothing should happen, and that's correct: the trigger filter did its job. Open the flow's **Run history** and you'll see only one run.

### 6. When it fails (it will, eventually)

Open the failed run from **Run history**. Every step shows a green tick or a red cross, and you can expand any step to see its exact **inputs and outputs**. This is the most useful debugging tool in Power Automate. Nine times out of ten the problem is obvious once you see what a step actually received: an empty ID, a column you forgot to fill, a name where a GUID was expected.

## Habits worth building now

- **Always build flows inside a solution.** Same rule as the app. It saves you from a painful migration later.
- **Filter in the trigger, not after.** Use *Filter rows* and *Select columns* (for "modified" triggers) so the flow only runs when it actually needs to.
- **Watch out for infinite loops.** A flow that triggers on *modified* and then updates the same row will trigger itself again, and again. Use *Select columns* so it only fires on the columns you care about, and don't update those columns from the flow.
- **Name your steps.** "Get a row by ID 3" means nothing six months later. "Get related Account" does. Renaming also makes your expressions easier to read.
- **Know the licensing basics.** Some connectors, Dataverse included, are **premium**. Your developer plan covers you for learning, but in a real company, check what your users' licenses include before you design around a premium connector.
- **Know when it's the wrong tool.** If it must happen *during* the save, or must be instant and guaranteed, consider a plug-in. If it's "after something changes, tell someone or update something elsewhere," a flow is perfect.

## Where to go next

Once this flow works, try these. Each one teaches something new:

1. **Add a Condition** to handle greetings with no account (branching).
2. **Build a scheduled flow** that runs every morning, uses **List rows** to fetch yesterday's greetings, and sends a summary email (loops and the *Apply to each* action).
3. **Add an approval:** when a greeting is created in a language you haven't used before, send an **Approvals** request before marking it favorite (human-in-the-loop flows).
4. **Try an instant flow** triggered from a button in your model-driven app (flows that users start themselves).
5. **Describe a flow to Copilot** in the Power Automate designer and then read what it built. It's a great way to learn which actions exist, as long as you check the result instead of trusting it blindly.

That's your first flow. The app you built last time now does something on its own: someone adds a row, and a message shows up in Teams. A lot of real Dynamics 365 automation is this same pattern, just with bigger tables and more steps.

Next time I'll probably look at **security roles**, the part of Dynamics 365 that decides who can see and do what. It's not glamorous, but it's where real projects succeed or fail.
