---
title: "Hello, World — Power Platform Edition"
description: "A newcomer's map of Dynamics 365 and the Power Platform, plus your first model-driven app in about thirty minutes."
date: 2026-12-09
image: "/images/hello-power-platform-hero.svg"
tags: ["power-platform", "dynamics-365", "dataverse", "power-apps", "model-driven-apps", "beginners", "hello-world"]
draft: false
---

Every language has its "Hello, World". You type one line, something shows up on the
screen, and you feel like you've gotten in. Dynamics 365 doesn't hand you that moment.
You open it for the first time and get a wall of product names: Sales, Customer Service,
Dataverse, Power Apps, Power Automate, model-driven, canvas, solutions, environments.
They all sound important, and none of them say where to start.

I know that feeling well. When I wanted to really understand how model-driven apps work,
I ended up building my own small clone of one: a side project I called **DynamicsID**,
where an admin defines tables, fields and relationships and the platform generates the
grids and forms for you. Rebuilding the core from scratch taught me what Microsoft's
platform is doing under the hood, and it turned out to be much simpler than all the
product names make it look.

This post is the guide I wish I'd had on day one: a mental model first, then an actual
"Hello, World" you can build in an afternoon.

## The one-paragraph mental model

**Dynamics 365 is a set of apps built on the Power Platform.** Sales, Customer Service and
Field Service aren't separate systems. They're *model-driven apps* that run on a shared
database called **Dataverse**. Microsoft builds them with the same tools you get as a
maker. So once you can build a small model-driven app yourself, you understand how
Dynamics 365 works.

The family, roughly:

| Piece | What it is | Think of it as |
|---|---|---|
| **Dataverse** | The cloud database with security, relationships and business logic built in | The foundation everything sits on |
| **Power Apps** | Tools for building apps: *model-driven* (data-first) and *canvas* (design-first) | The UI layer |
| **Power Automate** | Workflows that run when data changes, on a schedule, or on a button press | The "when this happens, do that" layer |
| **Power BI** | Reports and dashboards | The "show me the numbers" layer |
| **Copilot Studio** | Chat agents that can talk to your data | The conversational layer |
| **Dynamics 365 apps** | Ready-made model-driven apps (Sales, Customer Service…) on Dataverse | Apps Microsoft already built for you |

If you remember one thing, remember this: **Dataverse is the center.** Almost every
concept you'll run into is either describing data in Dataverse or showing it to someone.

## The vocabulary that actually matters

There are hundreds of terms. For your first month you need about eight.

- **Environment**: a container holding one Dataverse database plus its apps and flows.
  Usually you'll have Dev, Test and Prod. Never experiment in Prod.
- **Table** (formerly *entity*): something like a spreadsheet tab or a SQL table. *Account*,
  *Contact* and *Opportunity* are tables. You can add your own.
- **Column** (formerly *field* or *attribute*): one piece of data on a table: text, number,
  date, choice, yes/no, and so on.
- **Row** (formerly *record*): a single entry in a table.
- **Relationship / Lookup**: how tables point at each other. A Contact has a lookup to its
  parent Account. That's a one-to-many (1:N) relationship.
- **Form**: the screen for viewing or editing a single row.
- **View**: a saved list of rows with chosen columns, filters and sort order.
- **Solution**: a package that holds your customizations so you can move them from Dev to
  Test to Prod. *Always work inside a solution.* This is the habit that separates hobby
  projects from real ones.

You'll also see the old names (entity, field, record) all over older blogs, forum posts and
some error messages. They mean the same things. Microsoft renamed them a few years ago and
the internet hasn't fully caught up.

When I built DynamicsID, my database schema came down to almost exactly this list:
a `tables` table, a `fields` table, a `views` table, and one big `records` table. That's
the trick of a model-driven platform. **You describe the data, and the app gets generated
from that description.** Forms and views are just metadata about how to show it. Once that
idea sinks in, model-driven apps stop feeling like magic.

## Your Hello, World: a model-driven app in ~30 minutes

Let's build something small but real: a **Greetings** app that stores "hello world"
messages in different languages and links each one to an Account.

### 1. Get a free place to play

Sign up for the **Power Apps Developer Plan**. It's free and gives you your own developer
environment with Dataverse. Use a work or school account if you can. Then go to
[make.powerapps.com](https://make.powerapps.com) and check the environment picker in the
top-right corner. Make sure you're in your *developer* environment, not someone's shared
default one.

> Tip: if you're joining a company that already uses Dynamics 365, ask for access to a
> **sandbox** environment instead. Same idea, closer to what you'll work on.

### 2. Create a solution (don't skip this)

Go to **Solutions → New solution**.

- **Display name:** Hello World
- **Publisher:** create a new one, e.g. *Hello Publisher* with prefix `hw`

The prefix gets added to everything you create (`hw_greeting`, `hw_language`). It's how
you can tell at a glance which customizations are yours and which came from Microsoft. Pick
something short and meaningful. It's painful to change later.

### 3. Add a table

Inside your solution: **New → Table**.

- **Display name:** Greeting
- **Primary column:** Message (this is the column that shows up as the row's "name")

Then add a few columns:

| Column | Type | Notes |
|---|---|---|
| Message | Text (primary) | e.g. "Hello, World" |
| Language | Choice | English, Indonesian, Spanish, Japanese… |
| Is Favorite | Yes/No | Just to try a boolean |
| Account | Lookup → Account | Your first relationship |

That last column is the important one. Adding a lookup to **Account** connects your
custom table to a standard table that every Dynamics 365 app uses. That's how real
customizations are built: you extend the existing model instead of starting over.

### 4. Shape the form and view

Open the Greeting table and look at **Forms** and **Views**. Dataverse already created
defaults for you.

- Edit the **Main form**: drag *Language*, *Is Favorite* and *Account* onto it. Save and
  **Publish**.
- Edit the **Active Greetings** view: add *Language* and *Created On* as columns, and sort
  by *Created On* descending. Save and **Publish**.

"Publish" trips up nearly every beginner. Saved changes don't show up in apps until they're
published. If you've changed something and nothing looks different, publish first, then
investigate.

### 5. Build the app

**New → App → Model-driven app**, name it *Hello World App*.

In the app designer, add a page for the **Greeting** table and, for good measure,
**Account** and **Contact**. The left-hand navigation (the *sitemap*) fills in for you.
Save, publish, and hit **Play**.

### 6. Say hello

Click **+ New**, type `Hello, World`, choose *English*, pick an Account, and save.
Add another: `Halo, Dunia`, *Indonesian*.

That's it. You have a working business app with a real database, a relational link to
standard CRM data, forms, list views, search, sorting, security roles, and an audit-ready
platform underneath. You didn't write any code. Your Hello, World is done.

Now open the **Account** you picked and look at its related tab. Your greetings are
listed there. That's the relationship working in both directions, and it's the same
mechanism that links Contacts to Accounts or Cases to Customers in Dynamics 365.

## Where to go from here

Once the basics click, this is roughly the order I'd explore things in:

1. **Business rules**: no-code logic on forms ("if Language is Japanese, make Account
   required"). Good for learning how the platform runs logic.
2. **Power Automate (cloud flows)**: "when a Greeting is created, send me a Teams
   message." This is your first taste of automation.
3. **Security roles**: who can read, create, or delete which tables. Dynamics projects
   live or die on this, so learn it early.
4. **Solutions & ALM**: export your solution as *managed*, import it into another
   environment. Then look at the **Power Platform CLI** (`pac`) and pipelines.
5. **Developer extensibility**, when you need it: JavaScript on forms, **plug-ins** (C#
   code that runs inside Dataverse on create/update/delete), and the **Web API** for
   talking to Dataverse from outside.

A rule of thumb people repeat in this field, and it's true: **configure before you
customize, customize before you code.** The platform already does a lot. Often the most
senior answer is "there's a setting for that."

## A few things I wish someone had told me

- **Read the docs on Microsoft Learn.** The Power Platform and Dynamics 365 learning paths
  are free, current, and better than most paid courses.
- **Naming matters forever.** Display names can change; schema names (`hw_greeting`)
  can't. Think for ten seconds before you hit save.
- **Don't fight the platform.** If you're writing a lot of code to make a form act like a
  custom web app, step back. Maybe it should be a canvas app or a custom page, or maybe
  the requirement needs to change.
- **Default environment ≠ playground.** Everyone in the tenant can usually make things
  there. Keep your experiments in your own developer environment.
- **Build something small, for real.** I learned more from rebuilding a tiny model-driven
  engine than from any slide deck. You don't have to go that far. A single custom table
  that solves an actual annoyance at work will teach you more than ten tutorials.

Welcome to the Dynamics 365 world. It looks huge from the outside, but under the hood
it's tables, columns, rows, and screens generated from them. You just said hello to it.

More soon. Next up is probably your first Power Automate flow.
