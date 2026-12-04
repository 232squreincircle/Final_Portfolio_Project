# Finishing the final portfolio

Edit `portfolio/index.html`. The bracketed text marks writing and link placeholders. After replacing a prompt with your own copy, remove the `edit-note` class if you want the text to take on the main body color.

| Section | What to add |
| --- | --- |
| Hero | Confirm the display name Kevin Liu. Write a one-sentence introduction. The current hero is from your photography blog (`images/digital4.jpg`). To swap it, provide a landscape image and a short description for its alt text. |
| Field of study | Your major or program, one area of focus, and how communication relates to it. |
| Interests | Two or three sentences about your photography or other relevant interests, with one specific example. The photography blog link already works. |
| Coursework | For each of the six assignments, provide the real title, a short description, and a file or a shareable link. Include your role when the work was collaborative. |
| Design notes | Describe a choice you made, the visitor task it supports, and what you noticed when you tested or revised it. Connect it to a concept from Norman if it informed your choice. |
| Contact | Write an invitation and supply either an HTTPS form endpoint or the email address you want to use so a delivery method can be set up. |

## Work with Bootstrap

The page loads Bootstrap 5.3.9 in the HTML `<head>` and then loads `portfolio.css` for the photography, typography, and color treatment. GitHub Pages can publish these files directly.

- The [grid classes](https://getbootstrap.com/docs/5.3/layout/grid/) set the layout. The Coursework row uses `row-cols-1 row-cols-sm-2 row-cols-lg-3`, so it displays one column on phones, two from 576 pixels, and three from 992 pixels.
- Each assignment uses a `card` and `card-body`. Both Explore my work links use `btn` with `portfolio-button` for their colors. The contact inputs use `form-control`.
- For a design choice you can test yourself, compare `row-cols-lg-3` with `row-cols-lg-2` after adding your real project titles. Check which version makes them easier to scan and use that observation in Design Notes if it helped you decide.

## Add the project links

For a local file, create `portfolio/work/` and put the file there. In the matching card, remove the `[Add … link]` line and uncomment the `<a>` line. Update its `href` to the actual path, such as `work/proposal.pdf`, or paste the full share URL. If you link to Google Drive, verify access in a signed-out browser. An oral presentation can link to slides or an accessible recording.

## Enable contact delivery

GitHub Pages serves the HTML. For delivery, set the form’s `action` to an HTTPS form endpoint that accepts the `name`, `email`, and `message` fields through POST. Remove `disabled` from the fieldset and replace the setup note with your contact guidance. Send a short test and verify receipt.

## Publish and submit

- GitHub Pages publishes this folder at [the portfolio URL](https://232squreincircle.github.io/Final_Portfolio_Project/portfolio/) from the existing `main` branch.
- Write 400–500 words in the reflection draft, addressing all five course goals with evidence from your own assignments and revisions. Keep your name at the top and the portfolio URL at the bottom.
- When the essay is ready to submit, grant editor access to `sjq4@pitt.edu` in Google Docs.
