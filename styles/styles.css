/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */

:root {
  /* colors */
  --background-color: white;
  --light-color: #f8f8f8;
  --dark-color: #505050;
  --text-color: #131313;
  --link-color: #3b63fb;
  --link-hover-color: #1d3ecf;

  /* fonts */
  --body-font-family: roboto, roboto-fallback, sans-serif;
  --heading-font-family: roboto-condensed, roboto-condensed-fallback, sans-serif;

  /* body sizes */
  --body-font-size-m: 22px;
  --body-font-size-s: 19px;
  --body-font-size-xs: 17px;

  /* heading sizes */
  --heading-font-size-xxl: 55px;
  --heading-font-size-xl: 44px;
  --heading-font-size-l: 34px;
  --heading-font-size-m: 27px;
  --heading-font-size-s: 24px;
  --heading-font-size-xs: 22px;

  /* nav height */
  --nav-height: 64px;
}

/* fallback fonts */
@font-face {
  font-family: roboto-condensed-fallback;
  size-adjust: 88.82%;
  src: local('Arial');
}

@font-face {
  font-family: roboto-fallback;
  size-adjust: 99.529%;
  src: local('Arial');
}

@media (width >= 900px) {
  :root {
    /* body sizes */
    --body-font-size-m: 18px;
    --body-font-size-s: 16px;
    --body-font-size-xs: 14px;

    /* heading sizes */
    --heading-font-size-xxl: 45px;
    --heading-font-size-xl: 36px;
    --heading-font-size-l: 28px;
    --heading-font-size-m: 22px;
    --heading-font-size-s: 20px;
    --heading-font-size-xs: 18px;
  }
}

body {
  display: none;
  margin: 0;
  background-color: var(--background-color);
  color: var(--text-color);
  font-family: var(--body-font-family);
  font-size: var(--body-font-size-m);
  line-height: 1.6;
}

body.appear {
  display: block;
}

header {
  height: var(--nav-height);
}

header .header,
footer .footer {
  visibility: hidden;
}

header .header[data-block-status="loaded"],
footer .footer[data-block-status="loaded"] {
  visibility: visible;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  margin-top: 0.8em;
  margin-bottom: 0.25em;
  font-family: var(--heading-font-family);
  font-weight: 600;
  line-height: 1.25;
  scroll-margin: 40px;
}

h1 { font-size: var(--heading-font-size-xxl); }
h2 { font-size: var(--heading-font-size-xl); }
h3 { font-size: var(--heading-font-size-l); }
h4 { font-size: var(--heading-font-size-m); }
h5 { font-size: var(--heading-font-size-s); }
h6 { font-size: var(--heading-font-size-xs); }

p,
dl,
ol,
ul,
pre,
blockquote {
  margin-top: 0.8em;
  margin-bottom: 0.25em;
}

code,
pre {
  font-size: var(--body-font-size-s);
}

pre {
  padding: 16px;
  border-radius: 8px;
  background-color: var(--light-color);
  overflow-x: auto;
  white-space: pre;
}

main > div {
  margin: 40px 16px;
}

input,
textarea,
select,
button {
  font: inherit;
}

/* links */
a:any-link {
  color: var(--link-color);
  text-decoration: none;
  overflow-wrap: break-word;
}

a:hover {
  color: var(--link-hover-color);
  text-decoration: underline;
}

/* buttons */
p.button-wrapper {
  margin: 12px 0;
}

a.button:any-link,
button.button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  margin: 0;
  border: 2px solid transparent;
  border-radius: 2.4em;
  padding: 0.5em 1.2em;
  font: inherit;
  font-weight: 500;
  line-height: 1.25;
  text-decoration: none;
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

a.button[aria-disabled="true"],
button.button:disabled {
  cursor: not-allowed;
  pointer-events: none;
}

a.button.primary,
button.button.primary {
  border-color: var(--text-color);
  background-color: var(--text-color);
  color: var(--background-color);
}

a.button.primary:hover,
a.button.primary:focus-visible,
button.button.primary:hover,
button.button.primary:focus-visible {
  border-color: var(--dark-color);
  background-color: var(--dark-color);
  color: var(--light-color);
}

a.button.primary[aria-disabled="true"],
a.button.primary[aria-disabled="true"]:hover,
a.button.primary[aria-disabled="true"]:focus-visible,
button.button.primary:disabled,
button.button.primary:disabled:hover,
button.button.primary:disabled:focus-visible {
  background-color: var(--light-color);
  border-color: var(--light-color);
  color: var(--dark-color);
}

a.button.secondary,
button.button.secondary {
  border-color: var(--text-color);
  background-color: transparent;
  color: var(--text-color);
}

a.button.secondary:hover,
a.button.secondary:focus-visible,
button.button.secondary:hover,
button.button.secondary:focus-visible {
  border-color: var(--dark-color);
  background-color: var(--light-color);
  color: var(--dark-color);
}

a.button.secondary[aria-disabled="true"],
a.button.secondary[aria-disabled="true"]:hover,
a.button.secondary[aria-disabled="true"]:focus-visible,
button.button.secondary:disabled,
button.button.secondary:disabled:hover,
button.button.secondary:disabled:focus-visible {
  background-color: var(--light-color);
  border-color: var(--light-color);
  color: var(--dark-color);
}

/* high-impact call-to-action */
a.button.accent,
button.button.accent {
  border-color: var(--link-color);
  background-color: var(--link-color);
  color: var(--background-color);
}

a.button.accent:hover,
a.button.accent:focus-visible,
button.button.accent:hover,
button.button.accent:focus-visible {
  border-color: var(--link-hover-color);
  background-color: var(--link-hover-color);
}

a.button.accent[aria-disabled="true"],
a.button.accent[aria-disabled="true"]:hover,
a.button.accent[aria-disabled="true"]:focus-visible,
button.button.accent:disabled,
button.button.accent:disabled:hover,
button.button.accent:disabled:focus-visible {
  background-color: var(--light-color);
  border-color: var(--light-color);
  color: var(--dark-color);
}

main img {
  max-width: 100%;
  width: auto;
  height: auto;
}

.icon {
  display: inline-block;
  height: 24px;
  width: 24px;
}

.icon img {
  height: 100%;
  width: 100%;
}

/* sections */
main > .section {
  margin: 40px 0;
}

main > .section > div {
  max-width: 1200px;
  margin: auto;
  padding: 0 24px;
}

main > .section:first-of-type {
  margin-top: 0;
}

@media (width >= 900px) {
  main > .section > div {
    padding: 0 32px;
  }
}

/* section metadata */
main .section.light,
main .section.highlight {
  background-color: var(--light-color);
  margin: 0;
  padding: 40px 0;
}

/* ==================================================================
   LAB GUIDE THEME (light version)
   ================================================================== */

/* ===== CX Enterprise Coworker light theme — Lab Guide ===== */

:root {
  --background-color: #fff;
  --light-color: #f6f6f8;
  --text-color: #1a1a1a;
  --muted-color: #9a9a9a;
  --link-color: #3b63fb;
  --link-hover-color: #1d3ecf;
  --body-font-family: 'Adobe Clean', 'Source Sans 3', 'Source Sans Pro', roboto, arial, sans-serif;
  --heading-font-family: 'Adobe Clean', 'Source Sans 3', 'Source Sans Pro', arial, sans-serif;
  --body-font-size-m: 16px;
  --adobe-red: #eb1000;
  --chip-bg: #fdecea;
  --chip-border: #e8483a;
  --chip-text: #c4291c;
  --accent-blue: #3b63fb;
  --check-green: #2fd18b;
  --line: #e1e1e1;
}

body { font-family: var(--body-font-family); background-color: var(--background-color); color: var(--text-color); }
main a:any-link { color: var(--link-color); }
main a:hover { color: var(--link-hover-color); }

/* ---- header: white bar like the Coworker site ---- */
header .nav-wrapper { background: #fff; border-bottom: 1px solid #e1e1e1; }
header nav a:any-link { color: var(--adobe-red); font-weight: 800; font-size: 28px; text-decoration: none; }
header nav .nav-sections p { color: #444; margin: 0; font-size: 15px; font-weight: 600; }

/* ---- page width + spacing ---- */
main > .section > div { max-width: 860px; }
main > .section { padding: 0; margin: 0; }
main > .section > div { padding-top: 12px; padding-bottom: 12px; }

main h1, main h2, main h3 { font-family: var(--heading-font-family); font-weight: 800; line-height: 1.15; color: #000; }
main h1 { font-size: 46px; margin: 0 0 12px; }
main h2 { font-size: 30px; margin: 28px 0 0; padding-top: 28px; border-top: 1px solid var(--line); }
main h3 { font-size: 18px; margin: 16px 0 8px; }
main em { font-style: normal; font-size: 13px; color: var(--muted-color); }
main strong { color: #000; }
main p { color: #333; }

/* ---- intro: centred, with the red glow ---- */
main .section.intro {
  background: radial-gradient(ellipse 55% 100% at 50% 0%, rgb(235 16 0 / 14%), rgb(255 255 255 / 0%) 72%);
}

main .section.intro > div { text-align: center; padding-top: 64px; padding-bottom: 24px; }

main .section.intro p:first-child {
  display: inline-block; margin: 0 0 16px; padding: 4px 14px; border-radius: 999px;
  background: var(--chip-bg); border: 1px dashed var(--chip-border); color: var(--chip-text);
  font-weight: 700; font-size: 12px; letter-spacing: .06em;
}

/* ---- "How to write a good prompt" table ---- */
main .columns.prompt-table { border: 1px solid var(--line); border-radius: 14px; overflow: hidden; margin: 8px 0; }
main .columns.prompt-table > div { display: grid; grid-template-columns: 200px 1fr; border-top: 1px solid var(--line); background: #fff; }
main .columns.prompt-table > div:first-child { background: linear-gradient(90deg, #2a1040, #6a1b9a); border-top: 0; font-weight: 700; color: #fff; }
main .columns.prompt-table > div:nth-child(even):not(:first-child) { background: #f6f6f8; }
main .columns.prompt-table > div > div { padding: 10px 16px; }
main .columns.prompt-table > div > div:first-child { font-weight: 700; border-right: 1px solid var(--line); }
main .columns.prompt-table > div:first-child > div:first-child { border-right-color: rgb(255 255 255 / 20%); }
main .columns.prompt-table p { margin: 0; font-size: 15px; color: inherit; }

/* ---- prompt boxes: the purple Coworker input look ---- */
main .section.prompt > div {
  position: relative; margin: 12px auto; padding: 0; border-radius: 20px; overflow: hidden;
  background: linear-gradient(135deg, #1c1026 0%, #38135a 55%, #5b1a7c 100%);
  border: 1px solid rgb(255 255 255 / 14%);
  box-shadow: 0 8px 28px rgb(110 30 160 / 22%);
  transition: background .35s ease, box-shadow .35s ease, border-color .35s ease;
}

/* "Prompt N" label as a red dashed chip */
main .section.prompt p {
  display: inline-block; margin: 14px 0 0 18px; padding: 3px 12px; border-radius: 999px;
  background: #3a1010; border: 1px dashed #e8483a; color: #ff8a7d;
  font-size: 13px; font-weight: 700; transition: background .3s ease, color .3s ease, border-color .3s ease;
}

main .section.prompt pre { position: relative; margin: 0; padding: 12px 120px 20px 18px; background: transparent; white-space: pre-wrap; overflow-x: visible; }
main .section.prompt pre code {
  font-family: 'Source Code Pro', Menlo, Consolas, monospace; font-size: 14px; line-height: 1.7;
  color: #f4eefa; background: transparent; padding: 0; white-space: pre-wrap; transition: color .3s ease;
}

/* copy button */
.copy-button {
  position: absolute; top: 12px; right: 16px; padding: 7px 16px; border: 1px solid rgb(255 255 255 / 35%);
  border-radius: 999px; background: rgb(255 255 255 / 12%); color: #fff;
  font: 700 13px/1 var(--body-font-family); cursor: pointer; backdrop-filter: blur(4px);
}

.copy-button:hover, .copy-button:focus-visible { background: #fff; color: #1c1026; }
.copy-button.copied { background: var(--check-green); border-color: var(--check-green); color: #06281c; }

/* ---- done state: box turns green ---- */
main .section.prompt.done > div {
  background: linear-gradient(135deg, #0d1f19 0%, #0f3b2c 55%, #14573f 100%);
  border-color: rgb(47 209 139 / 45%); box-shadow: 0 8px 28px rgb(18 128 92 / 22%);
}

main .section.prompt.done p { background: #0f3a2a; border-color: var(--check-green); color: #5ee6a8; }
main .section.prompt.done p::after { content: ' · Copied'; font-weight: 600; }
main .section.prompt.done pre code { color: #b9d8cb; }

/* check badge */
.done-badge {
  display: none; position: absolute; top: 14px; right: 16px; width: 26px; height: 26px; padding: 4px;
  border: 0; border-radius: 50%; background: var(--check-green); color: #06281c; cursor: pointer; line-height: 0;
}
.done-badge svg { width: 100%; height: 100%; }
main .section.prompt.done .done-badge { display: block; }
.done-badge:hover, .done-badge:focus-visible { background: #6df0b6; }

/* when done, the Copy button moves under the badge */
main .section.prompt.done .copy-button { top: 48px; }
.done-badge.pop { animation: badge-pop .55s cubic-bezier(.34, 1.56, .64, 1), badge-ring .8s ease-out; }

@keyframes badge-pop {
  0% { transform: scale(0) rotate(-30deg); opacity: 0; }
  60% { transform: scale(1.7) rotate(8deg); opacity: 1; }
  100% { transform: scale(1) rotate(0); opacity: 1; }
}

@keyframes badge-ring {
  0% { box-shadow: 0 0 0 0 rgb(47 209 139 / 65%); }
  100% { box-shadow: 0 0 0 18px rgb(47 209 139 / 0%); }
}

@media (prefers-reduced-motion: reduce) {
  .done-badge.pop { animation: none; }
  main .section.prompt > div, main .section.prompt p, main .section.prompt pre code { transition: none; }
}

/* ---- notes + checkpoints ---- */
main .section.note p { font-size: 13px; color: var(--muted-color); margin: 4px 0; }
main .section.checkpoint > div {
  background: #eef8f3; border: 1px solid #bfe6d4; border-left: 5px solid #12805c;
  border-radius: 12px; padding: 12px 18px; margin: 12px auto;
}

main .section.checkpoint p { margin: 0; font-size: 14px; color: #0b4d38; }
main .section.checkpoint strong { color: #12805c; }

main ul { padding-left: 24px; }
main li { color: #333; margin-bottom: 6px; }

/* ---- footer ---- */
footer { background: var(--background-color); color: var(--muted-color); border-top: 1px solid var(--line); font-size: 13px; }
footer .footer > div { max-width: 860px; }
footer p { color: var(--muted-color); }

/* ---- Sections 2 and 3: nav links, h4, lists, 3-column table ---- */
header nav .nav-sections a:any-link { color: #333; font-size: 16px; font-weight: 600; }
header nav .nav-sections a:hover { color: var(--adobe-red); text-decoration: none; }
main h4 { font-family: var(--heading-font-family); font-size: 16px; font-weight: 800; color: #000; margin: 20px 0 6px; }
main ol { padding-left: 24px; }
main .columns.prompt-table.three > div { grid-template-columns: 1fr 1fr 1fr; }
main .columns.prompt-table code, main .section p code { font-size: 14px; background: #f0f0f3; border-radius: 4px; padding: 1px 6px; }
