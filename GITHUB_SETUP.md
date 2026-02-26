# GitHub Repository Setup Instructions

## Option 1: Using GitHub Web Interface (Recommended)

### Step 1: Create Repository on GitHub
1. Go to [GitHub](https://github.com/new)
2. Sign in with your GitHub account (create one if needed)
3. Fill in the repository details:
   - **Repository name**: `assignment-app` (or your preferred name)
   - **Description**: "A comprehensive admin dashboard built with Next.js, MUI, and Zustand"
   - **Visibility**: Public (for sharing)
   - **Initialize repository**: Uncheck all options (we already have git)
4. Click **Create repository**

### Step 2: Push Local Repository to GitHub

After creating the empty repository on GitHub, you'll see instructions. Run these commands locally:

```bash
# Add GitHub as remote origin
git remote add origin https://github.com/YOUR-USERNAME/assignment-app.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

### Step 3: Verify on GitHub

Visit `https://github.com/YOUR-USERNAME/assignment-app` to verify your code is uploaded.

---

## Option 2: Using GitHub CLI (Fastest)

If you have [GitHub CLI](https://cli.github.com/) installed:

```bash
# Create repository at GitHub and set up remote in one command
gh repo create assignment-app --public --source=. --remote=origin --push
```

---

## What Gets Pushed?

The repository includes:
- ✅ All source code (src/)
- ✅ Configuration files (package.json, tsconfig.json, next.config.js, etc.)
- ✅ Comprehensive README.md
- ✅ .gitignore (excludes node_modules, .next, etc.)
- ❌ node_modules (excluded by .gitignore)
- ❌ .next build folder (excluded by .gitignore)

---

## After Pushing to GitHub

### 1. Share the Repository Link
The public URL will be:
```
https://github.com/YOUR-USERNAME/assignment-app
```

### 2. Enable GitHub Pages (Optional)
If you want to host on GitHub Pages:
1. Go to repository Settings
2. Scroll to "Pages"
3. Under "Build and deployment", select "GitHub Actions"
4. GitHub will auto-detect Next.js and build automatically

### 3. Add a License (Optional)
1. In repository, click "Add file" → "Create new file"
2. Name: `LICENSE`
3. GitHub will offer a license template selector
4. Choose "MIT License" for open-source projects

---

## Cloning Instructions for Others

Once pushed, anyone can clone and run your project:

```bash
# Clone repository
git clone https://github.com/YOUR-USERNAME/assignment-app.git
cd assignment-app

# Install dependencies
npm install

# Run development server
npm run dev
```

---

## Troubleshooting

### "fatal: origin already exists"
If you get this error, remove the existing remote first:
```bash
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/assignment-app.git
```

### "authentication failed"
If you get authentication errors:
1. Use GitHub Personal Access Token instead of password
2. Or set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### "fatal: unable to access repository"
Check your:
- GitHub username
- Repository name spelling
- Internet connection

---

## Quick Setup Checklist

- [ ] Created GitHub account
- [ ] Created new repository on GitHub.com
- [ ] Ran `git remote add origin ...`
- [ ] Ran `git push -u origin main`
- [ ] Verified files appear on GitHub.com
- [ ] Copied repository URL to share
- [ ] Tested cloning on another machine (optional)

---

For more help:
- [GitHub Docs: Creating a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)
- [GitHub Docs: Pushing to a repository](https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository)
