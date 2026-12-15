---
name: ats-check
description: Checks a CV/résumé the way an applicant tracking system (ATS, "jelentkezéskezelő rendszer", "sollicitatiesysteem") reads it - text extraction order, columns, tables, text boxes, photos and icons - and compares it with a job ad for missing keywords, then suggests or makes an ATS-friendly one-column version. Use when the user shares a CV (PDF, DOCX or text) and/or a job ad, asks why applications get no answer, or says "ATS check", "check my CV", "önéletrajz", "CV nézd át", "check mijn cv".
---

# ATS check for a CV

Many large employers let software read applications first: it pulls the text out of the CV and compares it with the job ad; what doesn't match is ranked lower or filtered out (a Harvard Business School and Accenture study found over 90% of surveyed employers use such systems to filter or rank candidates). A nice two-column CV with a photo and icons can hurt here. This skill shows the user what such a filter sees and how to fix it.

Answer in the user's language (Hungarian, Dutch, English...). Be concrete and kind; job hunting is stressful.

## 1. Get the inputs

- **The CV** as the file the user actually sends (PDF or DOCX), not a retyped copy. If they only paste text, say the layout test (step 2) can't be done and work from the text.
- **The job ad** (pasted text or a link). Without it, do step 2 only and say keyword matching needs the ad.
- Never invent experience, skills, degrees or dates. Only suggest keywords that are true for the user; ask when unsure.

## 2. Read it like a filter

Extract the plain text the way simple parsers do (read the file as text; for a PDF also try `pdftotext` without `-layout` if available, which reads line by line across columns). Then check and report:

1. **Reading order.** Do two columns get mixed line by line (e.g. a skills column merging into job history, so "hobbies" and "warehouse management" end up in one sentence)? Is the order name → contact → experience → education → skills still clear?
2. **Lost content.** Text in images, icons, logos, charts, skill bars/stars, text boxes, tables, headers and footers is often skipped or scrambled. List what disappeared or came out garbled (e.g. contact details only in the header, skill levels shown as dots).
3. **Photo and decoration.** The photo and icons are not read at all; anything important shown only that way is lost.
4. **Section headings.** Standard words the parser recognises: Experience / Work experience, Education, Skills, Languages (or the language's usual equivalents, e.g. Tapasztalat, Tanulmányok, Készségek, Nyelvek). Creative headings may not be mapped.
5. **Dates and titles.** Each job has a clear job title, employer and date range in a consistent format (e.g. 2019 - 2023 or 03/2019 - 05/2023).
6. **File.** A text-based PDF or DOCX (not a scanned image; if the text can't be selected, it is an image and unreadable), a sensible file name (Firstname_Lastname_CV.pdf).

Show the user a short excerpt of the extracted text where it goes wrong, so they can see what the filter sees.

## 3. Compare with the job ad

1. List the ad's requirements and key terms: hard skills, tools, certificates, languages, job titles, domain words. Keep the ad's **exact wording**.
2. For each, mark **found** (same words), **found under another name** (e.g. ad says "Excel", CV only says "ECDL"; ad says "B category driving licence", CV says "driving licence"), or **missing**.
3. For "another name": suggest writing the ad's word next to it ("Excel (ECDL, 2009)"), since the filter may not know they are related.
4. For "missing": ask whether it is true for the user; only then suggest where and how to add it. Don't keyword-stuff or hide words in white text.

## 4. Fix

Offer an ATS-friendly version, and make it if the user wants:
- One column, plain text flow, no tables, text boxes, graphics, skill bars or icons; contact details in the body, not the header/footer.
- Standard headings, reverse-chronological experience, consistent dates, short bullet points with the ad's own words where true.
- Common fonts, saved as a text-based PDF or DOCX (as the ad asks).
- Keep a designed version for handing to people if the user likes it; send the plain one to online application forms.

When producing a file, write a DOCX or PDF (use the docx/pdf skills if available) and re-run step 2 on it to prove it extracts cleanly.

## 5. Report

- **What the filter sees:** the main reading/extraction problems, with the excerpt.
- **Keywords:** found / under another name / missing, as a short table.
- **Top 3 changes** that matter most for this ad.
- The self-test the user can repeat for every application: copy all text from the PDF, paste it into Claude, and ask: "Read this as a screening program: what can't you read, and which words from the ad are missing?" If the order is scrambled there, a filter may struggle too.
- Context, one line: under the EU AI Act, AI systems used to screen or rank job applicants are classed as high-risk, so employers using them have extra obligations; the user may ask whether a human reviews applications.
