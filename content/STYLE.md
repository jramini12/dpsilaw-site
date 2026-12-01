# How DPSI Law blog posts are written

Read this before every post. A post fails if a reader could think "a chatbot wrote this". It should read like a working interpreter who has sat the DPSI explaining it to a friend over coffee: clear, calm, specific, a little opinionated.

## Every post tells one story

A post is not a list of tips. It follows the reader through one situation from start to finish.

1. **Open on a moment the reader will face.** Put them in it, in the second person, in two or three sentences. "The examiner finishes reading the first paragraph of the police statement and looks at you. You have five minutes, and the word 'remand' is sitting in line two." No throat-clearing, no "In this article we will", no definitions of the DPSI to start.
2. **Name the problem in that moment.** What goes wrong for most people here, and why.
3. **Walk through it in order.** Before, during, after. Each section moves the reader forward in time or deeper into the task. A reader should be able to say what happens next.
4. **Show one worked example.** A real legal sentence, a real pair of terms (bail / parole), a real 60-second routine, written out in full. One good example beats five bullet points.
5. **End with what to do this week.** One or two concrete actions, then stop. No summary of what you just said, no "good luck on your journey".

Hypothetical scenes in the second person are fine ("picture the role play..."). Invented named people, fake quotes, made-up candidates or examiner remarks are not.

## Sound like a person

- Write mostly in paragraphs. Use a list only when the content really is a list (the five units, fees, a checklist). At most two lists per post.
- Vary sentence length. Some short. Some longer, with a clause that carries a detail the reader will remember.
- Contractions (you'll, it's, don't). Plain words. "Use", not "utilise". "Help", not "facilitate".
- Say what you think when it's earned: "I'd do Unit 01 first, because..." beats "Candidates may wish to consider...".
- One word per thing. If it's "the role play", don't later call it "the oral scenario" and "the interpreting exercise".
- Headings say what the section gives the reader ("What the examiner listens for in the first minute"), not one-word labels ("Overview", "Tips", "Conclusion").
- Bold at most a few times in a post, only for a term the reader must not miss.
- British spelling. Straight quotes. No emoji.

## Never

Words: delve, crucial, pivotal, tapestry, testament, underscore, showcase, vibrant, intricate, meticulous, landscape, robust, garner, foster, enhance, leverage, multifaceted, seamless, elevate, unlock, empower, game-changer, journey, realm, embark, navigate, comprehensive, invaluable, plethora, myriad, paramount, holistic, nuanced, "a key role", "it's worth noting", "it's important to note", "in conclusion", "in summary", "whether you're", "look no further".

Patterns:
- Sentences starting with Additionally, Furthermore, Moreover, Ultimately, Overall, Notably.
- "Not just X, but Y" / "It's not X, it's Y".
- Groups of three adjectives or three benefits ("clear, accurate and confident"). Use one or two.
- Tails that start with -ing after a comma (", ensuring you...", ", helping you...", ", making it..."). Cut them or make a new sentence.
- "Stands as", "serves as", "marks a shift". Use "is".
- Vague authority: "studies show", "experts agree", "many candidates find". Cite a source or say nothing.
- Questions as headings in every section, or a FAQ block bolted on the end.
- Em dashes or en dashes.

## Original material

Every post should contain something a reader can't get from CIOL's pages or another blog.

- **The app's own practice dialogues** are in `content/research/app-scenarios.json` (written for the DPSI Law app, ours to use). Quote a short excerpt (up to about 6 lines) as the worked example when it fits, and say it comes from one of the app's practice dialogues. Don't paste whole scripts.
- Worked examples you build yourself from real legal language: a sentence, the trap in it, and how you'd render it.
- Never reproduce third-party glossaries or exam papers. Link to them instead.

## Leave room for our interpreter

The posts are checked by a public service interpreter, the owner's wife. Her experience is what makes this site worth reading, so the draft must make space for it:

- Never write in her voice, invent her experiences, or claim she said anything.
- In the pull request description, add a section "Questions for our interpreter" with 2 short, specific questions whose answers would make this post better (e.g. "What did you do when you didn't know a term mid-role-play?"). She'll answer by adding a short quote block to the post: `> **From our interpreter:** ...`
- Some posts will become audio talks recorded by her, with the post as the transcript. Only she sets the `audio` field. Never add it yourself.

## Before opening the pull request

Read the post aloud in your head, top to bottom, as a sceptical editor hunting for AI tells. For every sentence ask: would a person who has sat this exam say it like this? Rewrite anything stiff, generic or padded. Then cut 10%. Then run `node scripts/check-posts.mts` on it.
