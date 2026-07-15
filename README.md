# Robo-Librarian: The Archive of Unanswered Questions

Robo-Librarian is an interactive website made for a digital humanities course presentation. It imagines a future library where books are organized by the human questions they can respond to rather than only by author, genre, or subject.

## Project Structure

- `index.html` contains the chapters and interface structure.
- `style.css` controls the layout, visual design, animation, and responsive behavior.
- `script.js` handles interaction, question generation, scoring, history, and offline book records.
- `books.xml` stores the bibliographic information and interpretive metadata.
- `images/` contains the background and book-cover artwork.

## Recommendation Method

The reader creates a question profile by selecting a core concept, interpretive lens, discipline, reading goal, and mood. Each book is compared with that profile using the following weights:

| Layer | Weight |
| --- | ---: |
| Core concept | 40% |
| Question lens | 22% |
| Discipline | 16% |
| Reading goal | 12% |
| Mood | 7% |
| Shelf affinity | 3% |

The results are divided into a primary response, alternative pathways, and a serendipity recommendation. A detailed breakdown makes the ranking visible instead of treating it as a black box.

## Running the Website

For an offline presentation, extract the complete ZIP file and double-click `index.html`. Use a recent version of Microsoft Edge or Google Chrome. No server or internet connection is required for the main experience.

For development, the website can also run through a local server:

```bash
python -m http.server 5500
```

Then open `http://127.0.0.1:5500/index.html`.

## Presentation Path

Begin with the Question Chamber and select one option in each stage. Explain the weighting system in the Algorithmic Observatory, reveal the Living Bookshelf, and finish with the Question Passport. The final section connects computational recommendation with the limits of algorithmic interpretation.
