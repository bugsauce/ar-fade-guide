# AR Fade Guide Prototype

A lightweight, single-page mobile web app that uses your phone's front camera, **MediaPipe Face Landmarker**, and **Three.js** to project adjustable **#1 (3 mm), #2 (6 mm), and #3 (10 mm)** fade guideline bands around your head in real time.

## How to Deploy to GitHub Pages

1. Create a new public repository on GitHub (e.g. `ar-fade-guide`).
2. Upload `index.html` (and optionally this `README.md`) to the root of the repository.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select your branch (`main`) and folder (`/ (root)`), then click **Save**.
5. After ~1 minute, open your live link (`https://<your-username>.github.io/<repo-name>/`) on your phone over HTTPS and allow camera access.

## Controls
- **Fade Base Height:** Moves all three rings up or down to set your baseline.
- **Band Spacing:** Adjusts the distance between `#1`, `#2`, and `#3`.
- **Head Scale:** Resizes the 3D head mesh to match your head proportions.
- **Line Opacity:** Controls how strongly the rings show over the camera feed.
