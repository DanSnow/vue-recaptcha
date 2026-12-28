## Purpose

Define how the `vue-recaptcha/nuxt` module behaves at runtime in a Nuxt app, so that enabling it does not disturb application startup.

## ADDED Requirements

### Requirement: Nuxt plugins start without client errors

The standard and enterprise Nuxt plugins SHALL add the reCAPTCHA script tag through Nuxt's `useHead`, and SHALL NOT require the application or another plugin to have called `useHead` first.

#### Scenario: Production build with no other head usage

- **WHEN** a browser loads a production build of a Nuxt app that uses `vue-recaptcha/nuxt` and whose own code does not call `useHead`
- **THEN** the page renders its content, no page error is raised, the console contains no `NUXT_E1005`, and the document contains exactly one reCAPTCHA `api.js` script tag

#### Scenario: Enterprise plugin

- **WHEN** the module is configured with `enterprise` set to `true` and the plugin runs
- **THEN** the plugin adds the script tag through the `useHead` provided by Nuxt
