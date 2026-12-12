# SAFE RIDE – Smart Vehicle Safety and Emergency Rescue System

Website for **Team ASPHALIS** (Jerald Sam, Vijay Anand, Antony), Loyola International Residential School, Palanchur.

SAFE RIDE warns drowsy drivers and automatically sends an SMS with the GPS location after a collision.

## Files

```
index.html        main page
css/style.css     styles
js/script.js      menu, tabs, image viewer, price estimate
images/           pictures used on the page
.nojekyll         tells GitHub Pages to serve files as they are
```

## Publish on GitHub Pages

1. Create a new repository on github.com (for example `safe-ride`).
2. Upload all files in this folder, or push them from a terminal:
   ```bash
   git init
   git add .
   git commit -m "Add SAFE RIDE website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/safe-ride.git
   git push -u origin main
   ```
3. In the repository go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/ (root)**, then **Save**.
5. After a minute your site is live at `https://YOUR-USERNAME.github.io/safe-ride/`.
