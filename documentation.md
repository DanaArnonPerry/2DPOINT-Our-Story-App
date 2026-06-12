# Our Story - Documentation

## Overview
"Our Story" is a digital life journaling application designed for families. It allows family members (like grandparents) to answer guided questions about their past, and collaboratively builds a digital "Book of Life".

## Features
- **Admin Settings (`AdminSettings.tsx`):**
  - Manage the project's subject (e.g., Grandparents).
  - Invite participants (family members) via email.
  - View who has contributed to the project.
- **Family Tree (`FamilyTree.tsx`):**
  - Visual builder for a family tree structure.
  - Allows adding children/parents and editing their names and relationships.
- **Writer Flow (`WriterFlow.tsx`):**
  - The main writing interface.
  - Organized by topics (Roots, Childhood, Army, Family, Career, Hobbies, etc.).
  - Includes a question bank to prompt memories.
  - Auto-calculates progress based on the length of text written.
- **Reader View (`ReaderView.tsx`):**
  - A beautiful, book-like interface to read the final memories.
  - Includes a cover page.
  - Shows memories chronologically, along with the author and date.
