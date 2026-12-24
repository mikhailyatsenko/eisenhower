# Launch kit

Texts and pictures for the directories, Product Hunt and Show HN. Copy from the blocks as they are, except the [Show HN](#show-hn) notes. Every text describes the app as of December 24, 2026: before a launch, compare it with the live [Help page](https://howereisen.com/help).

The link is always `https://howereisen.com/`, with no UTM.

## Name and tagline

```text
Eisenhower Matrix
```

```text
Free Eisenhower Matrix online — no sign-up
```

## Descriptions

Up to 60 characters:

```text
Free online Eisenhower Matrix: no sign-up, just add tasks
```

Up to 260 characters (the Product Hunt limit):

```text
Sort tasks into Do First, Schedule, Delegate and Eliminate. Free, works in your browser, no account needed. Use it with a mouse, by touch or from the keyboard, add deadlines, print the matrix or save it as PDF. Sign in with Google only if you want sync.
```

About 500 characters:

```text
A free online Eisenhower Matrix. Open the page and sort your tasks by urgency and importance into Do First, Schedule, Delegate and Eliminate. There is no sign-up, no subscription and no ads.

Drag tasks between quadrants or move them from the keyboard. Set deadlines, undo mistakes, switch to a list view, print the matrix or save it as PDF.

Tasks are saved in your browser on your device. If you want them on other devices too, sign in with Google. It works on phones and has a dark theme.
```

## Directories

- **Alternative to / competitors:** Todoist, TickTick, Eisenhower.me.
- **Price:** free.
- **Platform:** web.
- **Tags, where the form offers them:** Eisenhower Matrix, task management, to-do list, productivity.
- **AlternativeTo:** no links inside the description, the form has its own fields for them.
- **SaaSHub:** submit `howereisen.com`, not a `vercel.app` address.

## Product Hunt

Name, tagline and the 260-character description are above. Pricing: free. First comment:

```text
Hi Product Hunt! I made this app for myself, because I like the approach: the Eisenhower Matrix asks two plain questions about every task. Is it urgent? Is it important?

You can try it right away: open the page, click a quadrant and type a task. No sign-up.

- Tasks are saved in your browser. Sign in with Google only if you want them on other devices.
- You can add, move, edit and complete tasks from the keyboard: 1–4 adds a task or moves the selected one, ? shows all the keys.
- On a phone all four quadrants fit on one screen.
- Print gives you the whole matrix on paper or as a PDF.

It is free, with no ads. I use it myself and would like to hear what is missing or gets in your way.
```

## Show HN

**Write the post yourself.** The [HN guidelines](https://news.ycombinator.com/newsguidelines.html) say: "Please don't put generated text in HN posts" and "Don't post generated text or AI-edited text". So below are a title and facts to write from, not a text to paste. The same goes for replies in the thread.

URL: `https://howereisen.com/`. Title (HN allows up to 80 characters):

```text
Show HN: A no-sign-up Eisenhower Matrix that keeps tasks on your device
```

Outline of the text:

1. What it is: a web app with four quadrants, tasks sorted by urgency and importance.
2. **[PERSONAL STORY: the author writes one or two sentences here. Why you made it, how you use it.]**
3. How it works:
   - No account: tasks are in `localStorage`, and the app does not send them anywhere.
   - Google sign-in is optional. Tasks then live in Firestore, with a copy cached on the device.
   - The whole matrix is one Tab stop. Arrows move the selection, 1–4 move the task to a quadrant, C completes, E edits, D sets a deadline, Ctrl/Cmd+Z undoes.
   - Print builds its own black-on-white 2×2 sheet, whichever view is on the screen.
   - Next.js, React, Zustand, Firebase, dnd kit. The text pages do not load the app or Firebase.
4. The source: `https://github.com/mikhailyatsenko/eisenhower`.
5. What you want feedback on, one concrete question.

Questions to be ready for:

- **"On your device, but is there tracking?"** The site loads Google Analytics. Do not write "no tracking" or "nothing leaves your browser".
- **"What if I clear my browser data?"** Without an account the tasks are gone.
- **"Is it open source?"** The README says MIT, but the repository has no `LICENSE` file. Add one before calling it open source.

## awesome-productivity

One pull request to [jyguyomarch/awesome-productivity](https://github.com/jyguyomarch/awesome-productivity), at the bottom of **Task Management**:

```markdown
- [Eisenhower Matrix](https://howereisen.com/) - Free online Eisenhower Matrix to sort tasks by urgency and importance, no sign-up needed.
```

Pull request title and text, its CONTRIBUTING asks for the link and the reason:

```text
Add Eisenhower Matrix to Task Management
```

```text
https://howereisen.com/ is a free web app for the Eisenhower Matrix. The Task Management section has no tool for this method yet. It works without an account, and tasks are saved in the browser. I am the author and use it myself.
```

## Pictures

Demo tasks only, nobody's real data. The gallery is 1270×760, in this order:

| File                                                                | What it shows                                      |
| ------------------------------------------------------------------- | -------------------------------------------------- |
| [icon-240.png](launch-kit/icon-240.png)                             | Icon, 240×240                                      |
| [gallery-1-matrix.png](launch-kit/gallery-1-matrix.png)             | The matrix with tasks and deadlines                |
| [gallery-2-action-panel.png](launch-kit/gallery-2-action-panel.png) | A selected task and the action panel with its keys |
| [gallery-3-list-view.png](launch-kit/gallery-3-list-view.png)       | The same tasks in List view                        |
| [gallery-4-dark-theme.png](launch-kit/gallery-4-dark-theme.png)     | Dark theme                                         |

Captions, where a site asks for them:

```text
Four quadrants: Do First, Schedule, Delegate and Eliminate
```

```text
Select a task and complete, edit or move it, from the keyboard too
```

```text
List view: all your tasks in one list
```

```text
Dark theme
```
