[[editions]]

## Ask a local agent {#prompt}

Open **teleos.games/update-help** on the computer where you play. Copy this prompt into a local chat or select the text yourself. Read the checklist [on this site](/update-help/index.md) or [on GitHub](https://github.com/someone-in-texas/TeleOS-Platform/blob/main/UPDATE.md).

```prompt
Read https://teleos.games/update-help/index.md or https://github.com/someone-in-texas/TeleOS-Platform/blob/main/UPDATE.md first. Help me update only the TeleOS copy I play. Keep my games, saves and settings. Explain the update, backup and recovery plan. Wait for my approval before changing anything.
```

You can also follow the steps below yourself, even if your console has never shown an update notice.

## Before you update {#backup}

1. **Find your usual copy.** Check the edition, version and build in Settings. If several copies exist, start with the one that shows your games. Verify the release and compatibility in the official guide for that edition.
2. **Save and back up.** Save your game and close it. Use [Back Up All Saves](/docs/saves/#backup) and [export your Gallery](/docs/gallery/#transfer) separately where available. Review exclusions. Keep private copies of your projects and settings, too.
3. **Check the backup.** Confirm the date, games and files you expect. Test recovery with a spare copy. Quit TeleOS and keep the old software and its closed library together. If a backup fails or a location is unclear, stop here.

## Universal on Windows or Linux {#universal}

The desktop development preview runs from a project folder. A fresh checkout can look empty. Follow the [Universal setup and recovery guide](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/agent-install-instructions.md).

- After the [backup checks](#backup), preserve the whole closed checkout, including `.local/console-v1/` and game projects. Universal Saves also use a separate folder under your computer account. Keep that data in place.
- Check the official origin, branch and local changes. Review the exact public revision. Leave forks, edits and diverged branches alone. Only approve a clean fast-forward that keeps the existing library location.
- Test the approved revision with its locked dependencies and `npm run console:smoke` using disposable data before opening your usual library. If verification fails, keep both copies. Recover with the old checkout and its matching pre-update data. Never open newer data with an older reader.

## Boot on a PC or in a VM {#boot}

Start with the [Boot update and recovery guide](https://github.com/someone-in-texas/TeleOS-Boot/blob/main/docs/updates.md). **Try** loses changes at shutdown or restart. The experimental Portable volume is for virtual machines. This preview provides no persistent library on physical hardware.

- **Compatible console update.** Keep the ISO and take a powered-off snapshot of a VM volume first. Only a configured image can review a signed update for that exact base. Use **System settings → TeleOS updates**. To return to the bundled console, choose **Use ISO version** offline. It leaves the library as it is.
- **Replacement ISO.** Keep the original image and powered-off volume together. Ask before touching storage. Test the new image on a separate copy and follow the documented copy upgrade if required. Recover with the untouched original pair. Never update a desktop checkout inside the guest or write a device automatically.

An unavailable check alone cannot tell you which route applies. A plain image has no online update service.

## TeleOS for Mac {#mac}

Keep your app, its linked checkout and library together. After the [backup checks](#backup), open **Settings → Updates**, choose **Review updates** if shown, then **Check Now**. Review the source and proposed change before approving the separate build and restart. Follow the [Mac update and recovery guide](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/UPDATES.md) or the [Mac installer instructions](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/agent-install-instructions.md) for your copy.

## Check your library {#verify}

Confirm the running version and build. Look for your usual games, saves, settings and screenshots before playing. If anything is missing, quit and preserve both copies. Check the library location and recovery instructions before deciding how to proceed.

## Checklist for the agent {#agent}

If you’re reading this guide for a player, start here. The prompt above links to this document and its companion on GitHub.

1. **Identify the copy.** If there are several copies, ask which one the player uses. Confirm its location, edition, current version and build, operating system and processor. Read the instructions in the selected checkout and the current official guide for that edition. Verify that the proposed revision is publicly released and compatible.
2. **Agree on the plan.** Explain the exact change, what will stay in place, where the private backup will be, how to verify the backup and how to return to the current version. Let the player save and quit their game. Wait for them to approve the specific plan before making changes. Keep backups local and private.
3. **Protect the original.** Follow the [backup checks](#backup) and the steps for the selected edition only. Keep the original software and data together. Leave forks, local edits, unrelated software, contributor settings and security settings alone. Never reset, erase or silently replace anything. Stop if the source, backup or compatibility is uncertain.
4. **Verify together.** Confirm the running version and the usual library with the player. Report what changed and where the recovery copy is. If any check fails, preserve both copies and explain the safest next step.
