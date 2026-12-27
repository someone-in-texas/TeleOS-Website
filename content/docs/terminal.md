## Open Terminal {#open-terminal}

This walkthrough uses a Mac. For another computer, use the same [Codex prompt](/install/#codex) with the [Windows PC](/install/windows/) or [Linux](/install/linux/) instructions.

Terminal is a Mac app where you can type instructions called **commands**. Codex CLI is the version of Codex you can run inside that app. If you already use Codex in a desktop app, you can [go straight to the TeleOS prompt](/install/#codex).

1. Hold the **Command** key (⌘) and tap the **Space bar** to open Spotlight.
2. Type **Terminal**. Choose the app with the dark window icon and press **Return**.
3. Look for a line ending in `%` or `$` and a blinking cursor. That line is the **shell prompt**. Your Mac is waiting for a command.

You can also open **Finder → Go → Utilities** and double-click **Terminal**. [Apple’s Terminal guide](https://support.apple.com/guide/terminal/open-or-quit-terminal-apd5265185d-f365-44cb-8b09-71a064a42125/mac) shows both ways.

## Try a harmless command {#first-command}

Select **Copy** below. Click in Terminal, press **⌘V** to paste, then press **Return** once. If you prefer to type, enter just the three letters. The `%` is already there.

```sh
pwd
```

`pwd` prints the path to the folder you’re in. A **path** is a folder’s address. You might see `/Users/alex` with your own account name. This command only shows information.

[[terminal]]

When a command finishes, the prompt usually returns. Some commands finish without printing anything. Read what a command does before pasting it, especially when it downloads software.

## Check for Codex {#check}

Run this one the same way.

```sh
codex --version
```

- **A version number appears.** You already have Codex CLI. [Choose your project folder](#folder).
- **You see “command not found”.** A fresh Mac usually needs the next step. If you installed Codex before, first try a new Terminal window with **⌘N**.

## Install Codex from Terminal {#install-codex}

For a first install, use OpenAI’s standalone installer for Mac. It works without setting up Homebrew or npm. The command downloads a script from `chatgpt.com` and runs it under your Mac account. Compare it with [OpenAI’s Codex CLI instructions](https://learn.chatgpt.com/docs/codex/cli). Continue if you trust the source.

```sh
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

1. Wait for the installer to finish. If it offers to start Codex now, answer **n** and press Return so you can choose a folder first.
2. Open a new Terminal window with **⌘N**. This lets your Mac find the new command.
3. Run `codex --version` again. When you see a version number, you’re ready.

If the installer detects another copy, pause before agreeing to remove anything. Keep using the existing installation if it works.

## Choose a folder {#folder}

Each Terminal window has a **current folder**. Codex starts there. For a fresh TeleOS install, use a Games folder inside your home folder. The `~` symbol means your home folder.

Run each line in order. The first creates **Games** if needed. The second moves into it. The last shows you the folder in Finder.

```sh
mkdir -p ~/Games
cd ~/Games
open .
```

The dot means “this folder.” If you see an existing **TeleOS** folder or you’ve installed the app before, [use your original copy](#existing-project). Otherwise, leave the Games folder ready for Codex. Return to Terminal by clicking its window.

## Start Codex and sign in {#sign-in}

Run this command in Terminal.

```sh
codex
```

Check the folder shown by Codex. If asked about trust, continue only when you recognize the folder and its contents. Choose **Sign in with ChatGPT** when prompted and follow the steps in your browser. Use an account with Codex access. Then return to Terminal.

Look for the Codex message box. You can now ask for help in ordinary language. **Terminal** boxes on this site contain commands. **Codex prompt** boxes contain messages for the agent. Keep passwords and sign-in codes out of messages.

## Ask Codex to install TeleOS {#install-teleos}

Paste the following message into **Codex** and press Return. You can ask it to explain any step before you approve it.

```prompt
{{installPrompt}}
```

A **repository** is the project and its history. **Cloning** downloads a working copy. A **build** turns the source code into a Mac app. Review the project address and the commands Codex proposes. Your Mac may offer to install Apple’s Command Line Tools, which include the tools needed to build TeleOS.

When it finishes, look for **Comet Run** on Home. Keep the downloaded folder. [Take your first flight](/docs/getting-started/#race).

## Open an existing project {#existing-project}

If Codex is still running, let it finish, type `/exit` **in Codex** and press Return. When the normal `%` or `$` prompt is back, choose the folder you want to work in.

- If TeleOS lives at the suggested location, run `cd ~/Games/TeleOS`.
- For a different location, type `cd` followed by a space. [Drag the project folder from Finder](https://support.apple.com/guide/terminal/trml106/mac) into Terminal to fill in its path. Press Return.

Use `pwd` to check the path and `ls` to list files. A TeleOS checkout includes `AGENTS.md` and `CARTRIDGE-SPEC.md`. Type `codex` and press Return to start there. You can [ask for a new game](/make-games/#codex) or [update TeleOS](/docs/updates/).

## When something looks wrong {#help}

- **Codex still isn’t found.** Check the installer’s last lines for the command to use in a new window. If you used the default standalone location, try `"$HOME/.local/bin/codex" --version`. If that works, Terminal needs help finding the installed copy. Share the message with someone you trust before installing again.
- **“No such file or directory.”** Check spelling, spaces and capitalization. Try the Finder drag method above.
- **A line ends in `>` and nothing happens.** You may have pasted half a command or missed a quote. At a shell prompt, press **Control+C** to cancel the unfinished line and start again.
- **The Mac build stops.** [Check the required tools](/install/#check-your-mac). Save the first error message and remove personal details before asking for help.

When you’re done, [leave Codex with `/exit`](https://learn.chatgpt.com/docs/developer-commands?surface=cli). Wait for the shell prompt, then quit Terminal with **⌘Q**. Closing Terminal leaves your installed app and saved files in place.
