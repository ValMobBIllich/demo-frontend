# AI Show Case
Simple react App with Real time Firebase db to realize communication.

Every Page demonstrates the basic functionality of a separate app.

Open link https://fed-republic.github.io/ai-show-case/

## Deployment

Use these 2 commands to deploy a project to GitHub io instance

`npm run predeploy`

`npm run deploy`

## Fixing the “RPC Failed; HTTP 400” Error in Git

Solution: Increasing the Post Buffer Size
To resolve this problem, increase Git’s HTTP buffer size using the http.postBuffer configuration. You can do this with the following command:

`git config --global http.postBuffer 157286400`

Why This Works

By default, Git’s buffer for HTTP operations is quite small. When pushing large files or numerous files simultaneously, the buffer can become overwhelmed, leading to the HTTP 400 error. Increasing the buffer size to 157286400 (approximately 150 MB) allows Git to handle larger payloads without running into this limitation. The above command increases the buffer size for all repositories on your system.

Verify the configuration by running:

`git config --global --get http.postBuffer`

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:
- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

---

## GCP Deployment

This guide provides step-by-step instructions for manually deploying a production-ready React Vite application to Google Cloud Platform (GCP) using App Engine.

### Prerequisites

Before you begin, ensure you have the following set up:

1.  **A Google Cloud Project**: Go to the [GCP Console](https://console.cloud.google.com/) and note your **Project ID**.
2.  **Google Cloud CLI**: [Install and initialize](https://cloud.google.com/sdk/docs/install) the `gcloud` command-line tool on your local machine.
3.  **Enabled APIs**: Make sure the **App Engine Admin API** and **Cloud Build API** are enabled for your project. You can enable them with the following commands:
    ```bash
    gcloud services enable appengine.googleapis.com
    gcloud services enable cloudbuild.googleapis.com
    ```

---

### Step 1: Configure App Engine

App Engine uses a configuration file named `app.yaml` to understand how to deploy and serve your application.

1.  In the root directory of your React project, there is a file named `app.yaml`.
2.  The configuration setup is specifically tailored for a Single-Page Application (SPA) to handle client-side routing correctly and avoid 404 errors on page refresh.

---

### Step 2: Build Your React Application

Create a production-ready build of your application. This command compiles your code and assets into a `dist` directory.

Run the following command from your project's root directory:

```bash
npm run build
```

---

### Step 3: Deploy to App Engine

You can deploy your React application into App Engine via the gcloud cli.

Run the following command in your project's root directory:

```bash
gcloud app deploy
```

---

### Step 4: Verify deployment

Run the following command to view your application inside the broweser at the specific published URL:

```bash
gcloud app browse
```
