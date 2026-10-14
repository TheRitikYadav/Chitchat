# Chitchat — Local Expressive Messaging UI

A small, dependency-light messaging interface built with **HTML, CSS and JavaScript**. Users type short messages, select emojis and choose from a curated GIF picker. The interface displays the active message and a short on-screen history.

## Features
- Keyboard-driven text entry with a large active-message display
- Emoji shortcuts and animated emoji presentation
- Curated external GIFs
- Temporary, in-page message history (up to ten entries)
- Responsive styling without a build system

## Run
```bash
git clone https://github.com/TheRitikYadav/Chitchat.git
cd Chitchat
python3 -m http.server 8000
```
Open http://localhost:8000. You can also open `index.html` directly.

## Implementation
| File | Purpose |
| --- | --- |
| `index.html` | Interface and controls |
| `script.js` | Message, emoji, GIF and history interactions |
| `style.css` | Responsive styles |

## Scope
This is a **single-browser visual messaging prototype**, not a network chat service. There is no user registration, real-time server, message persistence or end-to-end encryption. GIF assets depend on third-party hosts.

## Next steps
Add accessibility and keyboard tests, replace copied HTML with DOM cloning, and introduce a backend only if shared conversations become a project requirement.
