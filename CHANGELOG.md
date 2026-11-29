# Changelog

## 7.1.1

### Improvements and bug fixes

* Publishing a note as a reply to a message or post is now set up in the settings panel of the preview pane (in the advanced publishing menu).
* Removed the "General" heading from the plugin settings.
* The mtcute library was updated to 0.32.8.


## 7.1.0

### New features

* **Insert window.** Buttons, maps, media, collages, slideshows, references and formulas are now inserted from the context menu through a window with a tab for each element and a preview. A map can be added from a Google Maps, Yandex Maps, 2GIS or other service link, media picked from the vault, and a button placed in an existing row.
* **Buttons inside rich-text posts.** In the "Bot · Rich" and "Account · Rich" methods, buttons now stand where the `tg-buttons` block is written in the note rather than only under the post, and can be aligned left, center or right.

### Improvements and bug fixes

* Fixed a bug where captions on local media written as `![](file "Caption")` weren't kept in rich-text posts.
* A message link pasted into the "Post without a preset" field is now added as a reply right away, without pressing Enter.


## 7.0.0

### Major update: Buttons and files in posts

This update adds buttons under posts, previously available only in dedicated bots, and lifts almost every limit on attachments: rich-text posts now take files of any format, and bots take local media. In addition, a post can now be published as a reply to a message:

* **Buttons under posts.** The "Bot", "Bot · Rich" and "Account · Rich" methods now publish buttons under the post: links, text copying, coloured and inactive buttons, and buttons with custom emoji. Buttons are inserted from the editor context menu and look the same in the note and in the preview as they do in Telegram.
* **Any files in rich-text posts.** The "Account · Rich" and "Bot · Rich" methods now embed PDFs and files of any other format in the message, including .md attachments.
* **Local attachments in bot posts.** The "Bot · Rich" method now supports local photos, videos, GIFs and audio — previously only web attachments were available.
* **Files in the preview.** Attached files in the advanced publishing menu are now shown the way Telegram shows them — as blocks with a file icon, name and size.
* **Reply to a message.** A link to a message can now be pasted into the "Post without a preset" field of the advanced publishing menu — the post will be published as a reply to it.

### Improvements and bug fixes

* The mtcute library was updated to 0.32.6 — connecting to Telegram is now more reliable.
* Fixed a bug where the advanced publishing menu scrolled horizontally.
* Unselected publishing methods in presets now have a border.
* New animations for creating and deleting presets.
* The preset creation card was redesigned.
* The "Account + rich text" and "Bot + rich text" methods were renamed to "Account · Rich" and "Bot · Rich".


## 6.3.0

### New features

* **Connecting to Telegram through a proxy.** MTProto (including `dd` and `ee` secrets), SOCKS5, HTTP and HTTPS are supported. A proxy is added from a `tg://proxy` or `socks5://` link or an `ip:port:login:password` line — its details fill in automatically. Accounts and bots can use different proxies or a direct connection, and saved proxies are kept in the shared "Saved" tab.

### Improvements and bug fixes

* The plugin update notice in the settings has been redesigned.
* The plugin title and description were removed from the settings, following Obsidian's guidelines.
* The options of the "General" section were united into one group.
* The presets interface and interactions were improved, and new animations were added.
* The account login card interface and interactions were redesigned.


## 6.2.3

### Improvements and bug fixes

* The mtcute library was updated to 0.32.2 — logging in to an account with a QR code is now more reliable.


## 6.2.2

* **Hotfix.** A forum topic can now be entered manually as `ID/topic ID` or a topic link — previously such a post went to the General topic.


## 6.2.1

### Improvements and bug fixes

* The authentication bar has been redesigned, and new animations were added.
* The post preview has been improved: it now better reflects how a post will look after publishing, depending on the selected publishing method.
* Animations were added to various elements of the advanced publishing menu.
* The UI of presets has been improved.
* Fixed a bug when a link selected in the preview window squeezed the link icon into the text.
* Fixed a bug when the settings page scrolled automatically when a preset was created.
* Fixed the vertical centering of the vanilla Obsidian options.


## 6.2.0

### Improvements and bug fixes

* The plugin settings were migrated to the declarative Obsidian 1.13.0 API — they are now discoverable through the settings search.
* The minimum Obsidian version was raised to 1.13.0. Users on older versions still get plugin version 6.1.0.


## 6.1.0

### New features

* **Attachments in comments.** Pre-written classic comments can now contain media and documents as well.
* **Comments on scheduled posts.** Pre-written comments can now be scheduled along with the post when publishing to personal chats and groups.
* **New option "Comments follow post settings".** Located in the general plugin settings: changing a post's settings automatically applies them to the comments.
* **Comment settings.** Comments now have their own post settings bar.
* **Attachment preview.** If one of the classic publishing methods is selected, the preview shows attachments as an album above or below the text — the way they will appear in Telegram and according to the post settings.

### Improvements and bug fixes

* Fixed a bug where empty lines did not appear in rich-text messages.
* The link preview is no longer shown for rich-text methods or for messages with attachments, and the preview placement setting is disabled in those cases.
* Message cards in the advanced publishing settings now have headers numbering the posts and comments.
* Pre-written comments are now shown as separate cards in the preview.


## 6.0.0

### Major update: Custom emoji, post previews and settings

This update brings two major changes. The advanced publishing menu was significantly reworked, adding post previews as well as several new post settings. In addition, an emoji bar with no equivalent in Obsidian was added, with support for custom emoji packs and search:

* **Post previews.** The advanced publishing settings now show a preview — for notes with a single post as well as notes split into several posts with `\split` commands. Post settings are now displayed in a more compact form, and the send button lets you choose which of them to publish (when there are several).
* **Pre-written comments preview.** Pre-written comments are also shown in the preview under their post.
* **Link preview controls.** Click a link in the preview window to make it the source of Telegram's link preview (and Ctrl+Click opens the link). The resulting link preview is also loaded in the post's window, and it can be moved above the text or disabled entirely.
* **New post setting "Send when the recipient is online".** Available only for publishing methods that post as an account.
* **New option "Always publish silently".** Located in the general plugin settings, it lets you enable publishing all posts with a soundless notification by default, unless set otherwise in the advanced publishing settings.
* **Emoji bar with search.** In the Obsidian editor you can open the emoji bar with the "Insert emoji" command from the palette or with a hotkey. The bar fully mirrors Telegram's emoji categories and set, and also offers search by English and Russian keywords, category tabs and a recently used section.
* **Custom emoji support.** Custom emoji packs installed on an authorized account are loaded into the emoji bar. Animated emoji are drawn as still images but published as native Telegram custom emoji. Using them requires Telegram Premium on the publishing account.

### Improvements and bug fixes

* The "Insert post split marker" command no longer adds an extra empty line after the marker.
* Fixed a bug where the loaded chat list opened automatically without clicking the search field.

Thanks to @MrEfrill for the idea to add option of silent posting by deafult.


## 5.3.0

### New features

* **Publish without a preset.** To the advanced publishing settings a "Post without a preset" section was added. It allows to pick target chats, an author and a publishing method to send a one-off post without saving a preset.

### Improvements and bug fixes

* Fixed a bug where posts published to personal chats could not be edited because the link failed to resolve.
* Fixed a bug where accounts authorized in older versions failed with an "Invalid session string" error and couldn't publish.


## 5.2.0

### New features

* **Formatting tools in the note editor's context menu.** A new section has been added to the note's right-click menu, below the standard formatting options, with the "Insert post split marker" command and a "Rich-text formatting" submenu.

### Improvements and bug fixes

* Fixed a bug where links to posts and comments in chats the primary account can't access failed to load for editing when several accounts are authorized.
* Fixed a bug where the link to a post in an old-type (non-supergroup) group was fetched incorrectly, which prevented the post from being edited.
* The user guide inside the plugin can now be selected and copied.
* Improved security and stability.


## 5.1.0

### New features

* **Edit posts that were published separately with the `\split` command.** After the posts are published, the link to each post is written automatically inside its split command — for example `%% \split t.me/channel/123 %%`. When you edit a post, the plugin matches the link you chose in the advanced publishing settings with the link inside the command. Important reminder: the command marks the *end* of a post.

### Improvements and bug fixes

* Fixed a bug where attachments, text and pre-written comments hidden with `%% … %%` or `<!-- … -->` comments were still published.
* Fixed a bug where comment syntax inside inline code or a code block was removed from the published post.


## 5.0.3

### Improvements and bug fixes

* Added deletion of duplicate sessions. When you authorize into already added account, new session is saved and the old one is deleted.
* Fixed a bug when it was impossible to add local media to the rich-text post on edit.
* Fixed a bug that broke comments publication with account methods.


## 5.0.2

### Improvements and bug fixes

* Fixed a bug where a photo (or other attachment) added to an existing post did not appear when editing.
* Fixed a bug where editing a rich-text post converted it into a classic message.
* Fixed a bug where posting to a forum topic always opened the advanced publishing settings menu.
* Fixed a bug where editing a post in a forum topic was impossible due to incorrect link handling.
* When you select a link to edit a post that lives in a forum topic, the topic's name is now shown next to the group/channel name.
* When editing a post or a comment, the options that don't apply to edits are now disabled in the advanced publishing settings.


## 5.0.0

### Major update: rich-text formatting support for accounts

On [July 15, 2026](https://telegram.org/blog/communities-editor-invisible-messages) Telegram opened its Rich Text Editor to users with Telegram Premium. With this update the plugin gains a new posting method, "Account + rich text" — now you can publish rich-text posts as your own account:

* **Post rich-text as an account.** Pick the new "Account + rich text" method when creating a preset or in the advanced publishing settings.
* **Local media in rich messages.** Unlike bots, which can only attach media by web embedding (an HTTP/HTTPS link), "Account + rich text" lets you attach local media to posts. One important limitation: local documents (e.g. PDFs) can't be attached to rich-text messages.
* **Telegram Premium required.** Sending rich-text as an account is a Premium feature on Telegram's side. If you don't have Premium, you can use the "Bot + rich text" publication method.

Please note: this update affects user sessions, so a one-time re-login to your accounts is required. Your saved presets and bot tokens are unaffected.

### Improvements and bug fixes

* Improved detection of unsupported attachment combinations. When you try to send attachment sets that classic methods don't support, the post is not sent and an error is shown. The same happens when attachment count limits are exceeded.
* Fixed a bug where basic groups upgraded to supergroups still appeared in the chat search field — such groups are now filtered out and only working chats are shown.
* Completed the full migration of the User API from the deprecated GramJS to the current [mtcute](https://github.com/mtcute/mtcute); the plugin code was slimmed down.

## 4.0.0

### Major update: bots with rich-text formatting support

Version 4.0.0 brings bots back with a more important purpose: a full support of rich-text messages feature, intorduced by Telegram on [June 11, 2026](https://telegram.org/blog/watch-apps-and-more/#obscenely-rich-text-formatting-for-bots) only for bots. This is the biggest formatting update in the history of Telegram, which is great news for writers and admins. For example, post symbol limit is 32.000 now. Moreover, we introduce multiple accounts and reusable bot tokens support. Now you can:

* **Post as a bot again.** The Bot API posting method is back, alongside accounts. Any preset can post as an account, as a bot with classic text formatting and completely new, heavily extended rich-text formatting. See user guide to learn, how to use bot features properly.
* **Post rich-text messages.** Bot presets can post using Telegram's Rich Messages: headings, tables, ordered and task lists, block quotes, collapsible blocks, footnotes, formulas, inline media and more. Pick the "Bot + rich text" method when creating a preset or in the advanced publishing settings later. One important limitation, *imposed by Telegram*: Rich Messages can accept only web-embedded media (HTTP/HTTPS links), local file attachments are not supported.
* **Send rich-text comments.** Pre-written comments are send with the same publication method as the post.
* **Add multiple accounts.** Authorize into more than one Telegram account and choose which one each preset posts from.
* **Save and reuse bot tokens.** Bot tokens are now stored securely in your Obsidian Keychain, can be named, and reused across multiple presets.
* **Send .md attachments as documents.** When the "Treat .md embeds as post comments" option is off, embedded .md files are attached to the post as documents.

Upgrading from 3.x should be seamless: your authorized account and presets carry over automatically — you don't need to log in again or rebuild your presets, and your previous account becomes the first entry in the new multiple-accounts list.

### Improvements and bug fixes

* Authorization and preset cards were completely redesigned.
* READMEs and User guides were updated with full rich-text formatting documentation.
* Various markdown and API parsing fixes.


## 3.1.1

* **Hotfix.** Fixed an bug when changelog and user guide were not opening.

## 3.1.0

### New features

* **Automatic scheduled posts links fetching.** If "Save posts links" option is enabled in the settings and you make a scheduled post, the plugin will create a task to fetch the link after publication. Fetching happens in two scenarios: when Obsidian is open on scheduled time or when you open Obsidian past scheduled time — the link is automatically fetched and inserted to the corresponding property.
* **Edit pre-written comments after publication.** Links to published comments are stored in the separate `tg_comments` property and after publication you can edit them with the advanced publishing settings menu. Note that `telegram_links` property was renamed to `tg_posts`: if you used "Save posts links" feature, be sure to rename already existing property with the Obsidian core plugin [Properties view](https://obsidian.md/help/plugins/properties).
* **View changelog.** Available to view in the settings, the user guide, or via the palette command. Changelog notification in the settings can be dismissed and will not appear until the next update.

### Improvements and bug fixes

* New notifications that reflect post/comment editing process.
* Legacy auto-default preset feature removed. Now, if you have only one preset and try to post with the default option` and it is not set up, advanced publishing settings menu will open.
* GramJS `localStorage` API schema cache was disabled to avoid triggering linter issues.
* Fixed UI bugs in the advanced settings.
* Various markdown parsing fixes by @egorgvo.


## 3.0.1

* **Hotfix.** Security and stability updates.


## 3.0.0

### Major update

Version 3.0.0 of the plugin presents the biggest update since the beginning of development. The main change is migration from Bot API to User API with many enhancements. Now you can:

* **Authorize into your Telegram account.** No bot creation or any complex setup processes anymore!
* **Post, using Telegram Premium features.** If you have Telegram Premium, for example, you can send media attachments with text up to 4096 symbols (instead of 1024 with bots).
* **Schedule posts.** To do that, just open advanced publishing settings, pick a date and send the post.
* **Search chats in presets.** Presets were completely reimagined and now you can use search field to find target chats: your chat history will automatically load. The option to enter chat its `@username` or `ID` manually us still preserved.
* **Add multiple targets to one preset** Now every preset can hold multiple channels, groups, *forum topics*, chats and bots as publishing targets.

### UI/UX enhancements and bug fixes

* Plugin UI was generally cleaned up and restructured.
* New notifications that reflect posting process.
* Default preset feature updated: if no preset is set as the default, the Advanced publishing settings menu will open.
* Advanced publishing settings option was added to the context menu.
* New error notification when an attempt to publish is made, but the user is not logged in.
* New error notification when an attempt to update the post is made, but no text was changed.
* READMEs and user guide are updated to reflect all changes and new features.
* Startup time was optimized.
* Locales are updated, corrected and cleaned up.
* Fixed a bug when video attachments were sent as GIFs.
* Fixed a bug when pre-written comments were not sent.
* Fixed a bug when "Media attachments below the text" feature didn't work.

Thanks to @egorgvo for his valuable backend contributions.
Thanks to @aevxofficial for the idea to add posting to forum topics feature.
