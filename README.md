# TeleOS website

[teleos.games](https://teleos.games/) is the public website for
[TeleOS for Mac](https://github.com/someone-in-texas/TeleOS-for-Mac).

![TeleOS controller over the twilight sky. Website coming soon.](public/assets/preview.jpg)

## Preview

The page uses plain HTML and CSS. Open [public/index.html](public/index.html)
in a browser, or run a local server from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

Visit [localhost:8000](http://localhost:8000/) and check the page in both
portrait and landscape orientations.

## Publish

Upload the **contents** of `public/` to the `public_html/` folder for
`teleos.games` on Hostinger. There is no build step. Publishing is manual,
so a push to GitHub alone does not update the live page.

## Artwork

The [controller mark](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/ef850a03d9b691b74ea8dd16c5e89e0757cdcc6e/Resources/Mark.png)
and [twilight sky](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/ef850a03d9b691b74ea8dd16c5e89e0757cdcc6e/Resources/Twilight.png)
come from TeleOS for Mac. The sky is encoded as WebP for the website.
The GitHub mark comes from [Primer Octicons](https://github.com/primer/octicons).
See [the media and icon notices](public/NOTICE.txt).
