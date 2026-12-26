---
title: "What to settle before you integrate Dynamics 365"
description: "Three conversations to have before anyone builds the connection: who owns the data, what happens when a call fails, and who gets access."
published: 2026-12-26
topic: "Dynamics 365"
tags: ["Integration", "Dataverse", "Architecture"]
minutes: 1
draft: false
---
Most integration questions sound technical and turn out to be about ownership. I'd settle these three before choosing a tool.

## Which system owns the record?

Go through the business entities one at a time and name the system that owns each. Customers might belong to Dynamics 365 while invoices belong to finance. Then write down which updates can travel in which direction, because "it syncs both ways" hides a lot of arguments.

Every record also needs a stable identifier that both sides know. Without one you end up matching on names.

## What happens when a call fails?

External calls time out. Assume it and design for it.

If a request is sent twice, the second one shouldn't create a second record, so make your writes idempotent. Put a limit on retries. And when a record has failed for the last time, it needs to land somewhere a person will see it.

## Who can do what, and how will you know?

Give each operation the least access it can work with. For monitoring, log a correlation ID and the type of failure. That's usually enough to trace a problem, and it keeps personal data out of your logs.

## Further reading

- [Dataverse Web API overview](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview)
