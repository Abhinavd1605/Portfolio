# Abhinav — From Kanigiri to code

Run npm ci on a fresh checkout and npm run dev to start Vite. Run npm test to build and run the installed Chrome browser through Playwright. Use npm run preview -- --port 5190 --host 127.0.0.1 to preview dist locally.

## Visit

Use the arrows or number markers to fly between chapters. Drag to orbit and scroll to zoom. Route overview pulls the camera back to all six locations. Use Chapters or Ctrl+K to search. In Reading mode use the bottom timeline or arrow keys. The first reading entry is #life-0. The last is #life-5.

## Edit

- journey.js holds the first-person journal, labels, captions and optional photos. Use a public folder path such as /photos/home.jpg for each photo.
- content.js holds the profile, technical skills, education, employment and six projects. Replace the PDF in public when updating the downloadable résumé.
- places.js builds the sites. region.js adds the surrounding landscape. world.js controls cameras and rendering. The locations are stylized and geographically compressed. The school and employer buildings are illustrative.
- To regenerate the journal prints after scene changes, first build and run the production preview on port 5190, then run node prints.mjs and rebuild. The reading view works without WebGL.
- The location references below inform the landscape and building silhouettes. No real photographs of Abhinav or his exact school or workplace were supplied.

## References

- [Kanigiri municipal report, chapter 2](https://cdma.ap.gov.in/sites/default/files/FINAL%20EIA%26EMP%20Kanigiri%20ULB.pdf#page=24)
- [Prakasam Barrage, Andhra Pradesh municipal report](https://cdma.ap.gov.in/sites/default/files/EIA%26EMP%20Report%20Mangalagiri.pdf#page=36)
- [Directorate General of Lighthouses and Lightships](https://dgll.nic.in/DGLL-light-house-location/about-chennai/chennai-lighthouse)
- [IIITDM Kancheepuram faculty handbook, campus photo](https://old.iiitdm.ac.in/img/faculty/Faculty%20Handbook%20%202023_final.pdf#page=1)

## Materials

The diffuse and OpenGL normal maps under public/materials come from [Poly Haven](https://polyhaven.com/license) under CC0. Asset IDs are rock_face_03, stony_dirt_path, clay_roof_tiles, asphalt_01, white_plaster_02, sparse_grass, coast_sand_01 and red_brick. Each source page is https://polyhaven.com/a/ followed by its asset ID.

## Landmark views

The Vijayawada and IIITDM chapters have a second camera position. The first references the [view of Kanaka Durga Temple from Prakasam Barrage](https://commons.wikimedia.org/wiki/File:View_of_Temple_from_Parakasam_Barage_in_Vijayawada.jpg). The campus takes its cues from the cover of the IIITDM faculty handbook linked above. The scenery and mural are original interpretations. Geometry and tree generators live in landmarks.js and grove.js.

## Project journal

Select Projects in the header to open a six-study picker over the current view. The full index is #work. Study URLs use #project-01 and sections use #project-01/part0 through part7. Edit the projects in content.js. Work.jsx contains the illustrated plates and shared picker, study.jsx contains the inspector and editorial pages, and work.css styles both. Run node work-check.mjs against the preview on port 5190 to verify the 3D round trip and update the project screenshots.

