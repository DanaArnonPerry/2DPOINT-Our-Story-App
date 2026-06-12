# Our Story - Architecture

## Tech Stack
- **Frontend Framework:** React (Vite)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Framer Motion for animations
- **Icons:** Lucide React
- **Validation:** Zod (for forms)
- **Backend/Database:** Supabase

## Project Structure
The project strictly follows the global rules separation of concerns:
- `src/components/`: Pure UI components (`MemoryCards.tsx`, `WritingArea.tsx`, `Header.tsx`, etc.)
- `src/pages/`: Route-level container components (`WriterFlow.tsx`, `ReaderView.tsx`, `AdminSettings.tsx`, `FamilyTree.tsx`)
- `src/services/`: All Supabase logic is encapsulated here (`adminService.ts`, `entriesService.ts`, `readerService.ts`, `treeService.ts`)
- `src/constants/`: Hardcoded config (`topics.ts`, `questions.ts`)
- `src/types/`: Types and interfaces (`models.ts`, `topics.ts`)

## Data Flow
- Pages invoke functions from `src/services/` to read/write data.
- Components never call Supabase directly.
- The UI handles exactly 3 states for all async actions: `Loading` -> `Error` -> `Success`.
- Modifying actions (Upsert, Invite) disable buttons and use `try/catch` to display alerts to the user.
