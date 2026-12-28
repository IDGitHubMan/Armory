# Armory
I read somewhere that an organized creative is dangerous. This project aims to establish an organized catalog of projects, notes, etc., and include a tracker to support growth.

## Planned Utilities
- Commonplace book
- Journal
- "Minimum viable day" (MVD) checklist
- Visual trackers (heatmaps, graphs)
- Project database

Ideally, these systems can talk to each other, allowing for a systematic view and collection of the creative's tools, ideas, and progress. For example, if an MVD task is to read, it is marked as complete if the user creates a commonplace entry. As such, I intend to develop an SQL database that stores all data and is accessible to each component. By visualising progress in each area, Armory incentivizes users to engage and develop themselves and their work.

## MVD Checklist

This utility is a user-created tier list of daily tasks and stretch goals. The tier list is divided into 3 tiers:
- Good - tasks that are required for each day
- Great - stretch goals that are more difficult, but have lower thresholds
- Excellent - stretch goals that are larger and more dedicated
The good tier helps to establish a baseline that allows users to acknowledge/celebrate smaller accomplishments, the great tier offers small possibilities to enhance the day (ie reading a few pages/chapters), and the excellent tier is for much more difficult but also even more recognizable/rewarding completions, such as dedicated time for a personal project.

### Basic features
- [ ] Customizable checklist for each tier
- [ ] Record-keeping system that tracks not only completion, but individual tasks for each tier
- [ ] Daily reset system

## Commonplace book
A commonplace book is essentially a record of quotes, ideas, and thoughts from external sources. Each entry has a date and time, the recorded text, and an optional reflection. This utility already has a solid implementation built with SQLite, so the main goal is to migrate it here and complete it.

### Basic features:
- [ ] Create and store entries
- [ ] Implement a tagging system
- [ ] Create a search function

## Journal
Distinct from the commonplace, the journal records your own thoughts and ideas. That's not to say it is entirely divorced, however, as reflections on commonplace entries should be referenced within the journal as well, since they together serve as a record of your growth. It'll likely utilize the same basic features as the commonplace book.

## Project Database
The database records projects and their organization, as well as progress and next steps for each individual project. Ideally, projects that have yet to be completed will have simple directives to initiate a simple starting point to continue from, so that they don't stagnate or completely burn out.

### Basic features
- [ ] Record of each project with progress, notes for continuation
- [ ] Reference to indicate what utilities/software/files the project uses
