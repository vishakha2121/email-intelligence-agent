

## Overview

The Email Intelligence Agent classifies emails into 6 intent categories:

## 1. Meeting Request

**Description:** Sender wants to schedule a meeting, call, or video conference.

**Keywords:** meeting, schedule, call, zoom, teams, calendar, available, time slot

**Example:**
> Subject: Team Sync Meeting
> Body: Can we schedule a 30-minute sync tomorrow?

**AI Reply Strategy:** Suggest 2-3 time slots, ask for confirmation

## 2. Question

**Description:** Sender is asking for information or clarification.

**Keywords:** question, how to, what is, can you explain, clarify, help with

**Example:**
> Subject: API Documentation Question
> Body: How do I get an access token?

**AI Reply Strategy:** Answer directly, offer additional help

## 3. Task Assignment

**Description:** Sender is assigning a task or requesting an action.

**Keywords:** please review, need you to, could you, task, action item, deadline

**Example:**
> Subject: PR Review Needed
> Body: Please review PR #123 by EOD

**AI Reply Strategy:** Acknowledge task, set expectations, ask clarifications

## 4. Information Request

**Description:** Sender is requesting data, documents, or reports.

**Keywords:** send me, share, document, report, data, file, attachment

**Example:**
> Subject: Q3 Report
> Body: Can you send me the Q3 sales report?

**AI Reply Strategy:** Provide info or explain when it will be available

## 5. Spam

**Description:** Unsolicited promotional, phishing, or irrelevant emails.

**Keywords:** winner, prize, urgent, verify your account, limited time offer

**Example:**
> Subject: You've Won $1000!
> Body: Click here to claim your prize

**AI Reply Strategy:** No reply generated (marked as spam)

## 6. Other

**Description:** Doesn't fit into above categories.

**Example:** General announcements, newsletters, personal messages

**AI Reply Strategy:** General professional acknowledgment

## Confidence Scoring

- **0.9-1.0:** High confidence - Very clear intent
- **0.7-0.89:** Medium confidence - Clear but some ambiguity  
- **0.5-0.69:** Low confidence - Multiple possible intents
- **0.0-0.49:** Very low confidence - Manual review recommended

## Customization

You can modify intent detection by:
1. Adding more examples to Gemini prompts
2. Creating new intent categories
3. Adjusting confidence thresholds in `config.py`