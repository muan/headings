# Headings

Bookmarklet for generating heading outline on random web pages.

[Drag the bookmarklet into your bookmark bar from this page](https://muan.github.io/headings/), or alternatively, create a bookmark with the following:

```js
javascript:%20void%20function()%7Blet%20e=%22%22;for(const%20r%20of%20document.querySelectorAll('h1,%20h2,%20h3,%20h4,%20h5,%20h6,%20%5Brole=%22heading%22%5D%5Baria-level%5D'))%7Bconst%20a=t(r);if(!r.closest('%5Baria-hidden=%22%22%5D,%20%5Baria-hidden=%22true%22%5D')&&(r.offsetHeight%3E0%7C%7Cr.offsetWidth)&&a)%7Bconst%20t=r.hasAttribute(%22aria-level%22)?Number(r.getAttribute(%22aria-level%22)):Number(r.tagName.match(/%5Cd/)%5B0%5D);e+=new%20Array(2*(t-1)).fill(%22-%22).join(%22%22)+r.tagName.toLowerCase()+%22:%20%22+a+%22%5Cn%22%7D%7Dfunction%20t(e)%7Bconst%20t=e.getAttribute(%22aria-labelledby%22);return(e.getAttribute(%22alt%22)%7C%7Ce.getAttribute(%22aria-label%22)%7C%7Ct&&r(document.getElementById(t))%7C%7Cr(e)).trim()%7Dfunction%20r(e)%7Blet%20r=%22%22;for(const%20a%20of%20e.childNodes)r+=a%20instanceof%20HTMLElement?t(a):a.textContent%7C%7C%22%22;return%20r%7Dconsole.log(e);%7D()
```

Source available in [`index.js`](/index.js).

The heading outline will be printed out in console like this (for [this pull request](https://github.com/github/text-expander-element/pull/3)):

```
h1: Fix example in Chrome #3
--h2: Conversation
----h3: muan commented on Jul 22, 2019 • edited 
----h3: koddsson left a comment
----h3: haacked commented on Jul 23, 2019 • edited 
----h3: muan commented on Jul 23, 2019
----h3: haacked commented on Jul 23, 2019
--h2: Footer
----h3: Footer navigation
```

## Why

> > When trying to find information on a lengthy web page, which of the following are you most likely to do first?

> **Navigate through the headings on the page –	68.8%**

> > When navigating a web page by headings, how useful are the heading levels (e.g., "Heading 1", "Heading 2", etc.) to you?

> The usefulness of proper heading structures is very high, **with 86.1% of respondents finding heading levels very or somewhat useful**.

Source: [WebAIM: Screen Reader User Survey #8 Results](https://webaim.org/projects/screenreadersurvey8)

## How

See [WebAIM: Semantic Structure](https://webaim.org/techniques/semanticstructure/#contentstructure).

### Section based outline algorithm?

~~[Section based outline algorithm](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/Using_HTML_sections_and_outlines) is [not implemented anywhere](https://github.com/whatwg/html/issues/83).~~ [Not a thing before, not a thing now.](https://github.com/whatwg/html/pull/7829).

## Alternative

[The Nu Html Checker](https://validator.w3.org/nu/) has an outline option, which shows the outline of https://muan.co as the following:

<img width="184" alt="Heading-level outline h1 Mu-An Chiou, h2 Photos, h2 Posts, h2 Notes, Structural outline, Mu-An Chiou, (indent) Photos (indent) Posts  (indent) Notes" src="https://user-images.githubusercontent.com/1153134/182740967-ef54089e-8c64-452b-8a02-0bcd5da62086.png">

This bookmarklet generates a matching outline:

```
h1: Mu-An Chiou
--h2: Photos
--h2: Posts
--h2: Notes
```

## Development

1. `npm install`
1. Change source in `index.js`
1. `npm run build`
1. Test bookmarklet from `index.html`
1. Commit changes
