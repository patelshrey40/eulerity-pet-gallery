1. i have got this take home assignment: https://eulerity-hackathon.appspot.com/web.html. solve the web take-home challenge and create a folder with all files and zip it. all code should reduce complexity, not add it. do not use slop code or patch work. the codebase should be elegant to read and follow with good coding standards.

2. build a fresh vite react/typescript app called eulerity-pet-gallery. use styled-components and react-router-dom. fetch https://eulerity-hackathon.appspot.com/pets with fetch. the api returns pet objects with title, description, url, and created.

3. implement src/api/pets.ts with one fetchpets function, src/types/pet.ts with one pet type, and src/hooks/usepets.ts for loading/error/empty state. keep the hook simple and do not add react query or redux.

4. build src/pages/gallerypage.tsx with search by title/description, sort by name a-z/z-a/date newest/date oldest, select all, clear selection, selected count, estimated selected file size, and download selected images.

5. implement image downloads in src/utils/downloads.ts by fetching selected urls as blobs, creating object urls, clicking temporary anchors, and revoking object urls. sanitize filenames in a helper and add tests for it.

6. add react-router-dom routes in src/app.tsx: / for landing, /gallery for the functional gallery, /pets/:petid for detail view, and /about for the about page. selection state should persist when going from gallery to detail and back.

7. split ui into src/components/toolbar.tsx, petgrid.tsx, petcard.tsx, pagination.tsx, statusview.tsx, app shell, and page header. keep components small and readable.

8. improve the data flow. move pet fetching into a root petsprovider so /gallery and /pets/:petid reuse one api request instead of each route fetching again.

9. keep the usepets hook name, but make it read from the pets context. petsprovider should expose pets, isloading, error, isempty, and refetch.

10. add src/utils/petviewmodel.ts to enrich api pets once with id, createdat, searchtext, thumbnailurl, and detailimageurl. use these derived fields for route ids, filtering, sorting, and optimized image rendering.

11. use transformed pexels urls for display thumbnails and detail images, but keep the original pet.url for downloads so the user receives the source file.

12. make file-size estimation lazy. src/hooks/useimagesizes.ts should only request sizes for selected pets. cache results and use bounded concurrency in src/utils/concurrency.ts.

13. extract query, sort, pagination, matchingpets, visiblepets, selectedpets, and selectedsizelabel into src/hooks/usegallerystate.ts. add tests for pagination reset and date sorting tie-break behavior.

14. make the ui aesthetic while still using styled-components. use the eulerity pet gallery brand direction: cobalt blue #1e40ff, lemon yellow #ffe600, petal pink #ffd1e4, cream #fff7e6, coral #ff4d4f, and ink blue #0d1b3d.

15. use image generation to create brandkit moodboards. include primary logo, icon mark, palette, typography, ui controls, icon states, selected badges, pet sticker style, patterns, and desktop/mobile gallery examples.

16. create additional generated assets for landing page direction: hero flow, mobile gallery, tablet 2-column layout, desktop gallery, pattern elements, and detail/download flow. save them under public/brandkit so the visual direction is visible in the repo.

17. create a landing hero asset at public/landing/hero-pet-path-clean.png. it should have cream background, cobalt blue wave, balanced dog and pet cards, no text baked into the image, and no watermark.

18. keep real text in html in src/pages/landingpage.tsx, especially "eulerity", "pet gallery", and "find. match. love." so it stays accessible and sharp.

19. redesign the gallery around the generated desktop reference. use a left sidebar app shell on desktop with eulerity branding, gallery/about nav, selected count, estimated size, and a download button.

20. on mobile, app shell should become a top bar with menu icon on the left, centered brand, and about/profile icon on the right. do not let the nav text clip the icon.

21. implement the required responsive grid exactly: src/components/petgrid.tsx should render 1 column on mobile, 2 columns on tablet, and 4 columns on desktop.

22. mobile page size should be 3, tablet page size should be 6, and desktop should be 8. add constants in src/utils/pagination.ts and use matchmedia inside usegallerystate.

23. fix the mobile overflow bug where toolbar columns were wider than the viewport. constrain toolbar, pet grid, and cards to calc(100vw - 40px) on mobile. check bar, grid, and card min-width values.

24. fix pagination going out of the viewport on mobile. do not render every page number. show previous, next, and only three relevant page buttons based on currentpage and totalpages in src/components/pagination.tsx.

25. fix the landing hero overlap. the gallery button should not collide with the dog or wave. keep the button centered and keep decorative artwork away from the tappable area.

26. add motion for react. install the motion package and import from motion/react. do not use the old framer-motion import path.

27. wrap src/app.tsx in motionconfig with reducedmotion="user" and a consistent transition. keep motion subtle and useful, not distracting.

28. add src/utils/animations.ts with shared variants: fadeup, staggercontainer, cardreveal, buttontap, and selectedpop. keep it small.

29. replace landing page css entrance keyframes with motion variants in src/pages/landingpage.tsx. animate hero image reveal, logo/tagline entrance, flow chips, and the gallery call-to-action.

30. add gallery micro-interactions: staggered pet card reveal in petgrid, card hover lift and image zoom in petcard, selected badge pop, toolbar button tap feedback, animated download notice with animatepresence, and pagination tap feedback.

31. add route/page polish: fade up animation for gallery, about page sections, pet detail image, and pet detail panel. do not add complex shared layout ids because they could destabilize routing.

32. the mobile toolbar was clipped on the right. inspect src/components/toolbar.tsx and fix grid-template-columns, min-width, and max-width. the download and select-all buttons must stay inside the viewport.

33. mobile pet cards were wider than the screen. check src/components/petgrid.tsx and src/components/petcard.tsx. add min-width: 0 and width constraints to grid, li, article, and image.

34. the mobile nav icon disappeared because the nav item css clipped all span children. add a data-nav-icon marker and change the selector to only visually hide the text span.

35. the pagination bar overflowed because page size 3 created too many page numbers. implement getvisiblepages(currentpage, totalpages) so only three page numbers render.

36. the hook handled empty state visually, but not explicitly. add isempty to src/context/petsstore.ts and src/context/petsprovider.tsx, then show "no pets available" separately from "no matching pets" in gallerypage.

37. after adding motion, run the type build because motion component typing can fail around styled components and router links. use motion.create(link) for animated react-router links.

38. run npm run lint, npm test -- --run, and npm run build after major changes. do not call the project complete until all three pass.

39. rebuild eulerity-pet-gallery.zip excluding node_modules, dist, .git, .ds_store, and local cache files.

40. prepare github submission under patelshrey40. initialize git if the folder is not already a repo, commit the project, create a public repo called eulerity-pet-gallery, and push main.

41. add prompts.md at the repo root for the reviewer. it should show the development prompts, include technical context like file names and bugs fixed, and show that the work was directed with clear constraints instead of vague vibe coding.
