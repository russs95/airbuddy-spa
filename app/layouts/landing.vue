<template>
  <div>
    <slot />
  </div>
</template>

<style>
/* ─── Public page font foundation ──────────────────────────────────────── */
/* Wrapping div .lp-landing-page scopes these rules to the public pages     */
.lp-landing-page {
  font-family: 'Mulish', system-ui, sans-serif;
}
.lp-landing-page h1,
.lp-landing-page h2,
.lp-landing-page h3 {
  font-family: 'Arvo', Georgia, serif;
}
</style>
