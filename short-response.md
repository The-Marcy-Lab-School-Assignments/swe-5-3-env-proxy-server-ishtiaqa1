# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will each be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content per question.

---

## Question 1:

Why is it unsafe to make requests to a third-party API (like Giphy) directly from frontend JavaScript code? What specific risk does this create, and how can a malicious user exploit it?

**Your answer here**:

Making requests to a **third-party API** directly from frontend **JavaScript** is unsafe because all **client-side code** is visible in the browser's **developer tools**. This means any **API key** embedded in that code can be read by anyone who opens the **Network** or **Sources** tab. A malicious user could copy the key and use it to make their own requests, running up your bill or exhausting your rate limit.

---

## Question 2:

What is the proxy server strategy? How does it help avoid exposing API Keys in client-side code while still providing access to APIs that require keys?

**Your answer here**:

The **proxy server** strategy routes **API** requests through your own backend instead of calling the **third-party API** directly from the browser. The frontend calls your server, your server adds the secret **API key** and forwards the request, then sends the response back to the client. The key never touches the browser, so users have no way to see or steal it.

---

## Question 3:

What is an environment variable, and why do we store API keys in a .env file instead of directly in source code? What role does .gitignore play in this setup, and what could go wrong if the .env file were accidentally committed to GitHub?

**Your answer here**:

An **environment variable** is a configuration stored outside your source code, like in a `.env` file, so things like **API keys** aren't hardcoded into your app. The `.gitignore` file tells **Git** to skip the `.env` file, keeping it out of version control. If `.env` were accidentally pushed to **GitHub**, the keys inside would be exposed.

---
