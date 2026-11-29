import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { mdToTelegramHtml, obsidianToRichMarkdown, rewriteEmbeds, richKindForExt, parseButtons, parseButtonRows, removeButtonBlocks, buttonsToRichMarkdown, buttonToHtml, buttonBlockAt, parseButtonAlign, type InlineButton } from '../src/markdown';

// `expect(x).toBe(y)` over node:assert, so the ported test bodies stay unchanged.
function expect(received: unknown) {
  return {
    toBe(expected: unknown) {
      assert.strictEqual(received, expected);
    },
  };
}

// Test cases for markdown to Telegram HTML conversion

test('Text', () => {
  const markdown = 'Hello world!';
  const expected = 'Hello world!';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Escaped text', () => {
  const markdown = 'Simple t`ext 2 + 2 * (32 / 32) = 4';
  const expected = 'Simple t`ext 2 + 2 * (32 / 32) = 4';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Headings', () => {
  const markdown = '# heading 1\n## heading 2\n### heading 3';
  const expected = '<b>heading 1</b>\n\n<b>heading 2</b>\n\n<b>heading 3</b>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Bold', () => {
  const markdown = '**bold text**';
  const expected = `<b>bold text</b>`;
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Bold character in word', () => {
  expect(mdToTelegramHtml('he**l**lo')).toBe(`he<b>l</b>lo`);
});

test('Italic', () => {
  const markdown = '*italic text*';
  const expected = `<i>italic text</i>`;
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Italic with underscores', () => {
  expect(mdToTelegramHtml('_italic text_')).toBe('<i>italic text</i>');
  expect(mdToTelegramHtml('a _b_ c')).toBe('a <i>b</i> c');
  expect(mdToTelegramHtml('_a_ _b_')).toBe('<i>a</i> <i>b</i>');
  expect(mdToTelegramHtml('_a__b_')).toBe('<i>a</i><i>b</i>');
});

test('Underscores inside words stay as they are', () => {
  expect(mdToTelegramHtml('snake_case_name')).toBe('snake_case_name');
  expect(mdToTelegramHtml('имя_файла_тут')).toBe('имя_файла_тут');
  // A candidate ruled out by the character before it doesn't hide a later one.
  expect(mdToTelegramHtml('a_b _c_')).toBe('a_b <i>c</i>');
});

test('Bold+Italic', () => {
  const markdown = '***bold+italic***';
  const expected = `<i><b>bold+italic</b></i>`;
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Strike', () => {
  const markdown = '~~strike text~~';
  const expected = `<s>strike text</s>`;
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Unordered list', () => {
  const markdown = '* list\n* list\n* list';
  const expected = '• list\n• list\n• list';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Unordered list with + marker', () => {
  const markdown = '+ list\n+ list\n+ list';
  const expected = '• list\n• list\n• list';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Unordered list with - marker', () => {
  const markdown = '- list\n- list\n- list';
  const expected = '• list\n• list\n• list';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Unordered list with mixed markers', () => {
  const markdown = '* list\n* list\n+ list';
  const expected = '• list\n• list\n• list';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Unordered list with mixed markers separated by blank line', () => {
  const markdown = '* list\n* list\n\n+ list\n+ list';
  const expected = '• list\n• list\n\n• list\n• list';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Ordered list', () => {
  const markdown = '1. list\n2. list\n3. list';
  const expected = '1. list\n2. list\n3. list';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Ordered list with ) marker', () => {
  const markdown = '1) list\n2) list\n3) list';
  const expected = '1) list\n2) list\n3) list';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Ordered list with mixed ) and . markers', () => {
  const markdown = '1) list\n2) list\n3. list';
  const expected = '1) list\n2) list\n\n3. list';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Link with alt', () => {
  const markdown = '[t.e.s+t](http://atlassian.com)';
  const expected = '<a href="http://atlassian.com">t.e.s+t</a>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Link with parentheses', () => {
  const markdown = '[Apple](https://en.wikipedia.org/wiki/Apple_(disambiguation))';
  const expected = '<a href="https://en.wikipedia.org/wiki/Apple_(disambiguation)">Apple</a>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Inline code', () => {
  const markdown = 'hello `world`';
  const expected = 'hello <code>world</code>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Code block', () => {
  const markdown = '```\ncode block\n```';
  const expected = '<pre>code block</pre>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Code block with language', () => {
  const markdown = '```javascript\ncode block\n```';
  const expected = '<pre>code block</pre>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('HTML Comment', () => {
  const markdown = '<!-- Comment -->';
  const expected = '';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Bold text in lists', () => {
  const markdown =
    '- To make text **bold**, surround it with double asterisks (`**`): `**This text is bold.**`';
  const expected =
    '• To make text <b>bold</b>, surround it with double asterisks (<code>**</code>): <code>**This text is bold.**</code>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Code after list', () => {
  const markdown = `1. Foo:\n\n\`\`\`\nBar\n\`\`\``;
  const expected = `1. Foo:\n\n<pre>Bar</pre>`;
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Multiple code blocks and lists', () => {
  const markdown = `1. Foo:\n\n\`\`\`\nBar\n\`\`\`\n\n2. Baz:\n\n\`\`\`\nQux\n\`\`\``;
  const expected = `1. Foo:\n\n<pre>Bar</pre>\n\n2. Baz:\n\n<pre>Qux</pre>`;
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Telegram V2: Special character escaping', () => {
  const markdown = 'Test with {braces} and |pipes| and =equals=';
  const expected = 'Test with {braces} and |pipes| and =equals=';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Blockquote preserves line breaks', () => {
  const markdown = `> line one
> line two
>
> line after break`;
  const expected = `<blockquote>line one\nline two\n\nline after break</blockquote>`;
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Blockquote with paragraphs preserves breaks', () => {
  const markdown = `> first paragraph
>
> second paragraph`;
  const expected = `<blockquote>first paragraph\n\nsecond paragraph</blockquote>`;
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Underline support with HTML <u> tags', () => {
  const markdown = 'This is <u>underlined</u> text';
  const expected = 'This is <u>underlined</u> text';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Spoiler support with HTML <span> tags', () => {
  const markdown = 'This is <spoiler>spoiler</spoiler> text';
  const expected = 'This is <spoiler>spoiler</spoiler> text';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Combined underline and spoiler', () => {
  const markdown =
    'Text with <u>underline</u> and <spoiler>spoiler</spoiler>';
  const expected = 'Text with <u>underline</u> and <spoiler>spoiler</spoiler>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Nested formatting with underline', () => {
  const markdown = '<u>**bold underline**</u>';
  const expected = '<u><b>bold underline</b></u>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('User mention links', () => {
  const markdown = '[John Doe](tg://user?id=123456)';
  const expected = '<a href="tg://user?id=123456">John Doe</a>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Escaping in V2 features', () => {
  const markdown = '<u>under_line_test</u>';
  const expected = '<u>under_line_test</u>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Complex nesting with all V2 features', () => {
  const markdown = '***<u><spoiler>nested</spoiler></u>***';
  const expected = '<i><b><u><spoiler>nested</spoiler></u></b></i>';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Thematic break with ---', () => {
  const markdown = 'before\n\n---\n\nafter';
  const expected = 'before\n\n───\n\nafter';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Thematic break with *****', () => {
  const markdown = 'before\n\n*****\n\nafter';
  const expected = 'before\n\n─────\n\nafter';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Thematic break with ___', () => {
  const markdown = 'before\n\n___\n\nafter';
  const expected = 'before\n\n───\n\nafter';
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

test('Mixed-level headings, blockquotes, and inline formatting', () => {
  const markdown = `### Aristotle

> Aristotle was a student of [Plato](https://example.com/plato) and tutored Alexander the Great for several years.

> His work on _Poetics_ studies the nature of writing and poetry in great detail.
# Legacy

His ideas shaped Western thought for centuries.
### Legacy

His writings remain a cornerstone of Western philosophy.`;
  const expected = `<b>Aristotle</b>

<blockquote>Aristotle was a student of <a href="https://example.com/plato">Plato</a> and tutored Alexander the Great for several years.</blockquote>

<blockquote>His work on <i>Poetics</i> studies the nature of writing and poetry in great detail.</blockquote>

<b>Legacy</b>

His ideas shaped Western thought for centuries.

<b>Legacy</b>

His writings remain a cornerstone of Western philosophy.`;
  expect(mdToTelegramHtml(markdown)).toBe(expected);
});

// Rich Messages render empty lines. Telegram drops a bare blank line (it's a block separator,
// and blocks render flush), so every blank line past the first \u2014 the one the paragraph break is
// written with \u2014 comes back as a block holding a non-breaking space: N blank lines render as
// N-1 empty lines.
const NBSP = '\u00A0';

test('Rich: one blank line is the paragraph break, and adds no empty line', () => {
  const markdown = 'first\n\nsecond';
  expect(obsidianToRichMarkdown(markdown)).toBe('first\n\nsecond');
});

test('Rich: two blank lines make one empty line', () => {
  const markdown = 'first\n\n\nsecond';
  expect(obsidianToRichMarkdown(markdown)).toBe(`first\n\n${NBSP}\n\nsecond`);
});

test('Rich: every blank line past the first makes an empty line', () => {
  const markdown = 'first\n\n\n\n\nsecond';
  expect(obsidianToRichMarkdown(markdown)).toBe(`first\n\n${NBSP}\n\n${NBSP}\n\n${NBSP}\n\nsecond`);
});

test('Rich: a line of nothing but whitespace counts as a blank line', () => {
  const markdown = 'first\n \t\n\nsecond';
  expect(obsidianToRichMarkdown(markdown)).toBe(`first\n\n${NBSP}\n\nsecond`);
});

test('Rich: blank lines around the message are dropped, not filled', () => {
  const markdown = '\n  \nfirst line\n\n\nlast\n \n\n';
  expect(obsidianToRichMarkdown(markdown)).toBe(`first line\n\n${NBSP}\n\nlast`);
});

test('Rich: a blank line inside fenced code stays blank', () => {
  const markdown = '```\ncode\n\nstill code\n```';
  expect(obsidianToRichMarkdown(markdown)).toBe('```\ncode\n\nstill code\n```');
});

test('Rich: nothing is injected inside a container block', () => {
  const markdown = '<tg-collage>\n\n![](https://x/a.jpg)\n![](https://x/b.jpg)\n\n</tg-collage>';
  expect(obsidianToRichMarkdown(markdown)).toBe(markdown);
});

test('Classic HTML still collapses the blank lines its own conversion introduces', () => {
  const markdown = 'first\n\n\n\nsecond';
  expect(mdToTelegramHtml(markdown)).toBe('first\n\nsecond');
});

test('Rich: uploaded-attachment refs are kept, unresolved local embeds dropped', () => {
  const markdown = 'Before\n\n![](tg://photo?id=m0)\n\n![](tg://document?id=m1)\n\n![[note.md]]\n\nAfter';
  const out = obsidianToRichMarkdown(markdown);
  assert.ok(out.includes('![](tg://photo?id=m0)'), out);
  assert.ok(out.includes('![](tg://document?id=m1)'), out);
  assert.ok(!out.includes('note.md'), out);
});

test('Rich: kind for file extension', () => {
  expect(richKindForExt('png')).toBe('photo');
  expect(richKindForExt('gif')).toBe('video');
  expect(richKindForExt('mp4')).toBe('video');
  expect(richKindForExt('mp3')).toBe('audio');
  expect(richKindForExt('pdf')).toBe('document');
  expect(richKindForExt('zip')).toBe('document');
  expect(richKindForExt('md')).toBe('document');
});

test('Rich: rewriteEmbeds offers every embed form and skips commented-out ones', () => {
  const seen: string[] = [];
  const out = rewriteEmbeds(
    '![[a.pdf|300]] ![alt](b.png "title") !(c.zip)[x] %% ![[d.pdf]] %% ![[keep.md]]',
    target => { seen.push(target); return target.startsWith('keep') ? null : 'R'; },
  );
  assert.deepEqual(seen, ['a.pdf', 'keep.md', 'b.png "title"', 'c.zip']);
  expect(out).toBe('R R R  ![[keep.md]]');
});

const BUTTONS_NOTE = [
  'Post text.',
  '',
  '```tg-buttons',
  '<button href="https://example.com" color="green">Website</button> <button copy="PROMO &amp; CO">Copy code</button>',
  `<button href='https://t.me/example' emoji="[👍](tg://emoji?id=5368324170671202286)" color="danger">Channel</button>`,
  '<button disabled>Sold out</button> <button>Nothing</button>',
  '```',
  '',
  'After.',
].join('\n');

test('Buttons: each line is a row, each <button> a button with its properties', () => {
  assert.deepEqual(parseButtons(BUTTONS_NOTE), [
    [
      { text: 'Website', url: 'https://example.com', color: 'success' },
      { text: 'Copy code', copy: 'PROMO & CO' },
    ],
    [{ text: 'Channel', url: 'https://t.me/example', color: 'danger', emojiId: '5368324170671202286', emojiFallback: '👍' }],
    [{ text: 'Sold out', disabled: true }, { text: 'Nothing' }],
  ]);
});

test('Buttons: colour names and a bare emoji id', () => {
  assert.deepEqual(parseButtonRows('<button href="https://a.com" color="Blue" emoji="123456789">A</button>'), [
    [{ text: 'A', url: 'https://a.com', color: 'primary', emojiId: '123456789' }],
  ]);
});

test('Buttons: commented-out blocks and other code blocks are ignored', () => {
  const note = '%%\n```tg-buttons\n<button href="https://a.com">A</button>\n```\n%%\n```html\n<button href="https://b.com">B</button>\n```';
  assert.deepEqual(parseButtons(note), []);
  assert.ok(removeButtonBlocks(note).includes('```html\n<button href="https://b.com">B</button>\n```'));
});

test('Buttons: tags inside a label are dropped', () => {
  assert.deepEqual(parseButtonRows('<button href="https://a.com"><b>Bold</b> <i><u>text</u></i></button>'), [
    [{ text: 'Bold text', url: 'https://a.com' }],
  ]);
});

test('Buttons: the block never reaches the message text', () => {
  expect(mdToTelegramHtml(BUTTONS_NOTE)).toBe('Post text.\n\nAfter.');
  assert.ok(!obsidianToRichMarkdown(BUTTONS_NOTE).includes('button'));
});

test('Buttons: rich markdown rows for account posts', () => {
  assert.equal(buttonsToRichMarkdown(parseButtons(BUTTONS_NOTE).slice(0, 2)), [
    '<tg-button-row>',
    '  <tg-button type="url" url="https://example.com" style="success">Website</tg-button>',
    '  <tg-button type="copy_text" text="PROMO &amp; CO">Copy code</tg-button>',
    '</tg-button-row>',
    '<tg-button-row>',
    '  <tg-button type="url" url="https://t.me/example" style="danger"><tg-emoji emoji-id="5368324170671202286">👍</tg-emoji> Channel</tg-button>',
    '</tg-button-row>',
  ].join('\n'));
  assert.equal(buttonsToRichMarkdown([[{ text: 'Sold <out>', disabled: true, url: 'https://a.com' }]]),
    '<tg-button-row>\n  <tg-button type="disabled">Sold &lt;out&gt;</tg-button>\n</tg-button-row>');
  assert.equal(buttonsToRichMarkdown([]), '');
  assert.throws(() => buttonsToRichMarkdown(parseButtons(BUTTONS_NOTE)), /BUTTON_NO_ACTION/);
});

test('Buttons: a written button reads back the same', () => {
  const buttons: InlineButton[] = [
    { text: 'Website', url: 'https://example.com/?a=1&b="2"', color: 'success' },
    { text: 'Copy & <paste> &amp;', copy: "PROMO 'X' &lt;", color: 'danger', emojiId: '5368324170671202286', emojiFallback: '👍' },
    { text: 'Sold out', disabled: true, color: 'primary', emojiId: '123456789' },
  ];
  for (const button of buttons) assert.deepEqual(parseButtonRows(buttonToHtml(button)), [[button]]);
  assert.equal(buttonToHtml(buttons[0]), '<button href="https://example.com/?a=1&b=&quot;2&quot;" color="green">Website</button>');
  assert.equal(buttonToHtml({ text: 'A', disabled: true, url: 'https://a.com' }), '<button disabled>A</button>');
});

const ROW_A = '<tg-button-row>\n  <tg-button type="url" url="https://a.com">A</tg-button>\n</tg-button-row>';
const BLOCK_A = '```tg-buttons\n<button href="https://a.com">A</button>\n```';

test('Buttons: rich posts carry each block where it is written', () => {
  assert.equal(obsidianToRichMarkdown(`Before.\n\n${BLOCK_A}\n\nAfter.`, { buttons: true }), `Before.\n\n${ROW_A}\n\nAfter.`);
  // A block right under a line of text still becomes its own block.
  assert.equal(obsidianToRichMarkdown(`Before.\n${BLOCK_A}\nAfter.`, { buttons: true }), `Before.\n\n${ROW_A}\n\nAfter.`);
  // Two blocks, each in its own place; the end of the post closes on the second.
  assert.equal(
    obsidianToRichMarkdown(`One.\n\n${BLOCK_A}\n\nTwo.\n\n${BLOCK_A.replace('A</button>', 'B</button>')}`, { buttons: true }),
    `One.\n\n${ROW_A}\n\nTwo.\n\n${ROW_A.replace('>A<', '>B<')}`,
  );
  // Deliberate empty lines before the block are kept, as anywhere else.
  assert.equal(obsidianToRichMarkdown(`Before.\n\n\n${BLOCK_A}`, { buttons: true }), `Before.\n\n \n\n${ROW_A}`);
  // Without `buttons` (comments) the block is simply dropped.
  assert.equal(obsidianToRichMarkdown(`Before.\n\n${BLOCK_A}\n\nAfter.`), 'Before.\n\nAfter.');
});

test('Buttons: a commented-out block, or buttons alone, send nothing', () => {
  assert.equal(obsidianToRichMarkdown(`Text.\n\n%%\n${BLOCK_A}\n%%`, { buttons: true }), 'Text.');
  assert.equal(obsidianToRichMarkdown(BLOCK_A, { buttons: true }), '');
  assert.throws(() => obsidianToRichMarkdown('Text.\n```tg-buttons\n<button>Nothing</button>\n```', { buttons: true }), /BUTTON_NO_ACTION/);
});

test('Buttons: an align line lines the rows up', () => {
  assert.equal(parseButtonAlign('align: center\n<button>A</button>'), 'center');
  assert.equal(parseButtonAlign('<button>A</button>\n  Align = Right  '), 'right');
  assert.equal(parseButtonAlign('align: centre'), 'center');
  assert.equal(parseButtonAlign('align: middle'), undefined);
  const out = obsidianToRichMarkdown('Text.\n\n```tg-buttons\nalign: left\n<button href="https://a.com">A</button>\n<button disabled>B</button>\n```', { buttons: true });
  assert.equal(out, 'Text.\n\n<tg-button-row align="left">\n  <tg-button type="url" url="https://a.com">A</tg-button>\n</tg-button-row>\n<tg-button-row align="left">\n  <tg-button type="disabled">B</tg-button>\n</tg-button-row>');
  // The align line is no button row of its own.
  assert.equal(parseButtonRows('align: left\n<button disabled>B</button>').length, 1);
});

test('Buttons: finding the block around the cursor', () => {
  const note = 'Text\n```tg-buttons\n<button href="https://a.com">A</button>\n```\nAfter\n```js\nx\n```';
  const open = note.indexOf('```tg-buttons');
  const close = note.indexOf('```\nAfter');
  const block = { contentFrom: note.indexOf('<button'), contentTo: close };
  assert.deepEqual(buttonBlockAt(note, open), block);
  assert.deepEqual(buttonBlockAt(note, note.indexOf('A</button>')), block);
  assert.deepEqual(buttonBlockAt(note, close + 3), block);
  assert.equal(buttonBlockAt(note, 2), null);
  assert.equal(buttonBlockAt(note, close + 4), null);
  assert.equal(buttonBlockAt(note, note.indexOf('x')), null);
  assert.deepEqual(buttonBlockAt('```tg-buttons\n```', 3), { contentFrom: 14, contentTo: 14 });
});
