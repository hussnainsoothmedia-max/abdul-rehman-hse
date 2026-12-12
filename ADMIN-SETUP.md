# Admin panel (add and edit blog posts)

The panel lives at **`/admin/`** on the site, for example `https://your-domain.com/admin/`.
It is Decap CMS. Its settings are in `public/admin/config.yml`.

The panel gives a form with these fields: title, short description, date, category, OHS/EHS, cover photo, photo description, post text and a draft switch. Pressing **Publish** saves the post as a Markdown file in `src/content/blog/`. The host then rebuilds the site, which takes about one minute.

---

## A. Try it on this computer (no login)

Open two PowerShell windows inside the `abdul-rehman-hse` folder.

```powershell
npx decap-server
```

```powershell
npx astro dev --port 4332
```

Then open http://localhost:4332/admin/index.html. The panel saves straight into the project files.

---

## B. Put it live for free, with email + password login (one-time setup)

Cost: free (GitHub free, Netlify free plan, DecapBridge free tier). Do this once. Workers never see these steps.

### Step 1: GitHub (stores the site files)
1. Sign up or log in at github.com.
2. Click **+**, then **New repository**. Name it `abdul-rehman-hse`, choose **Private**, and click **Create repository**.
3. On the empty repository page, click **uploading an existing file**.
4. Open the `abdul-rehman-hse` folder on your computer. Select everything **except** `node_modules`, `dist` and `.astro`, and drag it into the browser. There are about 41 files.
   - `.gitignore` is hidden in Windows. Turn on "Hidden items" in File Explorer to see and include it.
5. Click **Commit changes**.

### Step 2: Netlify (puts the site online)
1. Sign up at netlify.com with **Sign up with GitHub**.
2. Click **Add new site**, then **Import an existing project**, then **GitHub**, and pick `abdul-rehman-hse`.
3. The settings fill in by themselves from `netlify.toml` (build command `npm run build`, publish folder `dist`). Click **Deploy**.
4. After about 2 minutes you get a free address, such as `something.netlify.app`. Change the name under **Site configuration** if you want.
5. Under **Site configuration > Environment variables**, add `SITE_URL` = your site address (for example `https://abdul-rehman-hse.netlify.app`). Then click **Deploys > Trigger deploy**.

### Step 3: DecapBridge (the email + password login)
1. Sign up at decapbridge.com.
2. Add a new site:
   - Repository: `your-github-name/abdul-rehman-hse`
   - Site address: your Netlify address
   - It asks for a GitHub access token; follow its on-screen link to create one.
3. DecapBridge shows a block of `backend:` settings. Copy it.
4. On GitHub, open `public/admin/config.yml`, click the pencil icon, and replace the whole `backend:` block (from `backend:` down to just above `local_backend`) with the copied block. Click **Commit changes**. Netlify rebuilds by itself.
5. In DecapBridge, **invite users** by email. Each person gets an email, sets their own password, and can then log in at `your-site/admin/`.

Done. To remove someone's access, delete them in DecapBridge.

---

## C. What a worker does (every time)

1. Open `https://your-domain.com/admin/` and log in with email and password.
2. Click **Blog posts**, then **New Post**.
3. Fill in the form:
   - **Title**, **Short description** and **Date** (today).
   - **Category** and **Field** (OHS or EHS).
   - **Cover photo:** upload a landscape photo, at least 1600 px wide.
   - **Cover photo description:** one line about what the photo shows.
   - **Post text:** start with one plain sentence that says what the topic is. Use "Heading 2" for section headings and write them as questions.
4. Click **Publish**, then **Publish now**. The post is live in about one minute and appears first on the homepage as "Latest post".
5. To fix a post later, open it from the list, edit it and publish again.
6. To work on a post without showing it, switch on **Hide from site (draft)**.

Never type passwords into a post. Never post personal details such as CNIC numbers, dates of birth or phone numbers of workers.
