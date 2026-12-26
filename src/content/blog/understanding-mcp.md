---
title: "Before you put an MCP server in front of company data"
description: "What the Model Context Protocol does, where the access checks belong, and why I'd start with one read-only tool."
published: 2026-12-26
topic: "AI & Copilot"
tags: ["MCP", "Agents", "Security"]
minutes: 2
featured: true
draft: false
---
An AI application is more useful when it can look things up and get things done in other systems. The Model Context Protocol (MCP) gives it one standard way to do that. You run a server that offers tools, resources and prompts, and any application that speaks MCP can find them and use them.

## The server checks access, every time

Offering a tool and allowing someone to use it are separate decisions. Say your server has a tool that reads customer records. The model may decide to call it, but the server has to check who is asking and whether they're allowed to see that customer.

Don't leave that to the model. An instruction in a prompt isn't an access control.

## Start with one small tool

For a proof of concept I'd pick something read-only and run it on made-up data. Describe the inputs precisely and validate them on the server. Return only the fields the caller needs, and keep a log of what was called.

## Questions to answer before production

- Which identity does the application use to call the server?
- Which people and agents can see each tool, and which can run it?
- How are inputs checked, and how sensitive is what comes back?
- What gets logged?
- Which tools can change data, and who approves that?

What's available, how sign-in works and which integrations are supported all vary by product, so check the documentation for the host and client you've chosen.

## Further reading

- [Model Context Protocol specification](https://modelcontextprotocol.io/specification/)
- [Microsoft Copilot Studio documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/)
