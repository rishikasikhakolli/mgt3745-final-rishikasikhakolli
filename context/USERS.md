# USERS.md

## Primary user
As someone who travels casually, PROFILE-01 wants a fast way to combine all their travel highlights and updates into one place so their friends can come along the journey with them without being bombarded by frequent updates over more commonplace applications. They desire a low-pressure location to share their pictures, thoughts, and recommendations. Today, they usually text photos, stories, and specific location recommendations directly over messaging apps. This current approach is unsatisfying because sending scattered text messages is fragmented and could feel like pressure to respond for the receiver.

**Job statements**
- When I'm on a trip and see something worth remembering, I want to post a photo and a quick review in under two minutes, so I can record it before I forget the details.
- When I want to share my trip with friends, I want to send one link instead of many texts, so I can share without flooding their messages.

**Evidence ([docs/FEEDBACK.md](../docs/FEEDBACK.md), 2026-11-19)**
- 3 of 3 real users posted a review, the fastest within 2 minutes of opening the link.
- 1 of 3 wanted to post several foods in one review ("I wish I could input all the foods in one post"), so a single trip moment often has more than one photo.
- 1 of 3 said they liked that they "could just share what I did as part of my trip easily."

## Secondary user
PROFILE-02 is a friend of the traveler who wants to keep up with the trip without being flooded with texts or feeling obligated to reply to each one. Today, they get a stream of photos in group chats and miss context, like where a photo was taken or what the traveler thought of it.

**Job statements**
- When a friend is traveling, I want to see their highlights in one place, so I can catch up whenever I have time.
- When I'm looking at a friend's trip, I want to see the place's name and their review with each photo, so I can get recommendations for my own trips.

**Evidence ([docs/FEEDBACK.md](../docs/FEEDBACK.md), 2026-11-19)**
- 3 of 3 real users opened the shared link within 24 hours of receiving it, the fastest immediately.
- 1 of 3 said "I like the layout."

## Journey

```mermaid
title One trip, two users
  section Traveler posts
    Opens Travlr on the trip: 4: Traveler
    Posts a photo, spot name, and review: 5: Traveler
    Sends the link to friends: 4: Traveler
  section Friend follows
    Opens the link on their phone: 4: Friend
    Scrolls the trip cards: 5: Friend
    Wants to see more than one photo: 2: Friend
```
