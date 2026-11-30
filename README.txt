BEYOND THE MYTH — PROJECT

Files:
- index.html: landing / welcome page
- experiences.html: Choose Experience page
- css/style.css: all visual styling
- js/main.js: small interaction for the Game card while its destination is not ready
- assets/images/: place your images here

HOW TO CUSTOMIZE
1. Main hero image:
   Put your image in assets/images/ (for example socrates.jpg).
   In index.html, find .art-placeholder and replace that placeholder div with:
   <img src="assets/images/socrates.jpg" alt="Socrates" class="hero-image">
   Then add this to style.css:
   .hero-image { width:100%; height:390px; object-fit:cover; display:block; }

2. Experience card images:
   Put your images in assets/images/.
   In experiences.html, replace each .image-placeholder div with an img, for example:
   <img class="experience-photo" src="assets/images/interactive-chards.jpg" alt="Interactive museum">
   Add to style.css:
   .experience-photo { width:100%; height:100%; object-fit:cover; position:absolute; inset:0; }

3. First experience destination:
   Already linked to https://magenta-unicorn-1966e8.netlify.app/

4. Second experience destination:
   In experiences.html, find the second card and replace href="#" with your game URL.
   Remove data-coming-soon="true" and the <span class="coming-soon">COMING SOON</span> if you no longer need the placeholder state.

5. Run locally:
   Open index.html in your browser, or use a local development server.
   The site uses Google Fonts; an internet connection is needed for those fonts. Fallback fonts are included.

Note:
The phrase "Interactive chards" has been preserved exactly as provided. If you intended "Interactive charts" or "Interactive cards", edit it in experiences.html.
