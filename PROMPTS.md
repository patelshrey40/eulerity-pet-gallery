# prompts

this file contains a lightly edited, lowercase log of prompts used while building the eulerity pet gallery take-home. the goal was to give the ai agent clear product context, technical constraints, design direction, and quality expectations instead of asking for a vague one-shot implementation.

## project setup and requirements

1. i have a web take-home assignment for eulerity. build a fresh react and typescript app that fetches the pets api, displays pet images with title, description, url, and created date, and packages the project as a zip.

2. all code should reduce complexity, not add it. avoid patchwork and slop code. keep the codebase elegant, readable, and easy to follow with good engineering standards.

3. use vite, react, typescript, styled-components, and react-router-dom. implement a gallery route, a dynamic pet detail route, and an about page.

4. fetch the pet data with fetch. create one simple pet type, one api function, and a custom usepets hook that handles loading, error, and empty states.

5. manage selection globally so selected pets stay selected while navigating between the gallery, detail page, and about page.

## gallery functionality

6. build the gallery with search by title and description, sort by name a-z, name z-a, date newest first, and date oldest first.

7. add select all, clear selection, selected item count, estimated selected file size, and download selected images.

8. implement downloads by fetching each selected image as a blob, creating object urls, and triggering browser downloads with sanitized filenames.

9. add pagination. use 1 column on mobile, 2 columns on tablet, and 4 columns on desktop.

10. keep components focused: app shell, toolbar, pet grid, pet card, pagination, status views, gallery page, detail page, and about page.

## quality and performance

11. improve speed by fetching pet data once at the root and sharing it across routes through a provider.

12. enrich pet records once after loading with id, createdat, searchtext, thumbnailurl, and detailimageurl so filtering and rendering do not repeat work on every render.

13. use optimized image urls for thumbnails and detail display, but preserve original urls for downloads.

14. only fetch image sizes for selected pets, cache those size checks, and use bounded concurrency for size checks and downloads.

15. extract gallery state into a usegallerystate hook so query, sort, pagination, selected size, and derived results are easy to understand.

16. add focused tests for filtering, sorting, filename sanitization, view model generation, shared data loading, size caching, and pagination reset behavior.

## visual design and brand direction

17. make the ui aesthetic without violating the styled-components requirement. use a minimalist pet gallery brand system with cobalt blue, lemon yellow, petal pink, cream, coral red, and ink blue.

18. generate brandkit moodboards for the eulerity pet gallery identity. include logo direction, typography, color palette, sticker-style pet illustrations, ui controls, icon states, and gallery card examples.

19. use image generation to create brandkit extensions for the landing page, gallery, mobile layout, tablet layout, detail/download flow, pattern elements, and hero flow.

20. keep the visual system consistent and harmonious. avoid generic gradients, messy decoration, and oversized marketing sections. the app should feel polished, minimal, and intentional.

21. build a first-load landing page with a full-screen hero animation, clear eulerity pet gallery branding, the tagline find. match. love., and a gallery icon button that opens the functional gallery.

22. keep real text in html instead of baking text into the generated hero image, so the logo and headline stay sharp and accessible.

## responsive and layout fixes

23. fix the landing hero composition so the dog, pet cards, motion path, and blue wave are visually balanced around the centerline.

24. fix overlapping elements in the landing hero. the gallery button should not collide with the dog or wave.

25. redesign the gallery to match the provided desktop reference: left sidebar on desktop, clean top controls, large pet cards, selected-state check badges, and a compact selected summary panel.

26. optimize mobile and tablet layouts using the generated layout references. mobile should use one full-width column with larger cards and controls; tablet should use two columns.

27. fix mobile overflow issues. toolbar controls, cards, and pagination must stay inside the viewport on narrow screens.

28. update pagination so mobile does not render every page number in one row. show previous, next, and a compact set of relevant page numbers.

## motion and micro-interactions

29. add tasteful motion using motion for react. keep animations subtle, premium, and useful rather than distracting.

30. wrap the app with motionconfig using reducedmotion user preference support.

31. replace landing page css entrance keyframes with motion variants for the hero reveal, staggered text entrance, flow chips, and gallery call-to-action.

32. add gallery micro-interactions: staggered pet card entrance, card hover lift, image micro-zoom, selected badge pop, toolbar button tap feedback, and animated download notices.

33. add page-level fade and slide transitions for gallery, detail, and about routes. keep transforms and opacity as the main animated properties for performance.

34. add detail page reveal animations for the large image and detail panel without introducing complex shared layout ids.

35. animate status views and pagination controls while keeping visible focus states and accessible live regions intact.

## submission preparation

36. verify the final project with npm run lint, npm test -- --run, and npm run build.

37. create the final zip excluding node_modules, dist, git files, and local cache files.

38. prepare the project for github submission. add a prompts.md file that documents the ai prompts in lowercase and shows clear instructions, context, quality constraints, image generation, brandkit generation, responsive fixes, and final validation.
