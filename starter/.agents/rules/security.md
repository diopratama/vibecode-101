# Always-On Security Rules

1. **No Hardcoded Secrets**: Never hardcode API keys, passwords, tokens, or fallback secrets (`|| "dev-secret"`).
2. **Validate All Inputs**: Validate request bodies, query params, and path params with a strict schema on the server.
3. **Safe UI Rendering (Anti-XSS)**: Never pass user-supplied strings into `innerHTML`, `outerHTML`, or `eval()`. Use `textContent` or framework-escaped bindings.
4. **Server-Side Authorization**: Always verify authentication and resource ownership on the server.
5. **Safe Errors**: Return generic error messages to clients; never expose stack traces or internal file paths.
