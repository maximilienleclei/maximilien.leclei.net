const fs = require('fs');
const path = require('path');
const MarkdownIt = require('markdown-it');

// Configure markdown-it to preserve exact text
const md = new MarkdownIt({
  html: true,        // Allow HTML tags in markdown (like <u>)
  breaks: false,     // Don't convert \n to <br> (preserve paragraph structure)
  linkify: false,    // Don't auto-linkify URLs
  typographer: false // Don't replace quotes/dashes
});

// Directories
const MARKDOWN_DIR = 'markdown';
const UNITS_DIR = path.join(MARKDOWN_DIR, 'units');
const RESEARCH_FILE = path.join(MARKDOWN_DIR, 'artificial_sapience_research.md');
const SETUP_FILE = path.join(MARKDOWN_DIR, 'setup.md');

// Helper: Read markdown file
function readMarkdown(filepath) {
  return fs.readFileSync(filepath, 'utf8');
}

// Helper: Extract title from markdown (first # heading)
function extractTitle(markdown) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1] : 'Untitled';
}

// Helper: Extract number from filename (e.g., "01.md" -> 1)
function extractUnitNumber(filename) {
  const match = filename.match(/^(\d+)\.md$/);
  return match ? parseInt(match[1], 10) : 0;
}

// Helper: Convert markdown to HTML
function markdownToHTML(markdown) {
  let html = md.render(markdown);

  // Post-process: Convert [N] to <sup>[N]</sup> for footnotes
  html = html.replace(/\[(\d+)\]/g, '<sup>[$1]</sup>');

  // Post-process: Make bare URLs clickable while preserving the displayed text
  html = html.replace(
    /(^|[\s>])(https?:\/\/[^\s<]+)/g,
    '$1<a href="$2">$2</a>'
  );

  // Post-process: Convert internal references to links
  html = html.replace(/\[Artificial Sapience Research\]/g, '<a href="/artificial_sapience_research.html">Artificial Sapience Research</a>');

  return html;
}

// Generate header HTML with navigation
function generateHeader(iconPath = '') {
  return `    <header>
        <div class="header-container">
            <div class="header-left">
                <img src="${iconPath}image/image.png" alt="Maximilien Le Cleï" class="profile-photo">
                <div class="header-identity">
                    <h1>Maximilien Le Cleï</h1>
                    <div class="header-email">maximilien [at] leclei [dot] net</div>
                </div>
            </div>
            <nav class="header-nav">
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/setup.html">Personal Computers Setup</a></li>
                    <li><a href="https://codeberg.org/maximilienleclei/neo_together" target="_blank" rel="noopener noreferrer">Together Again</a></li>
                    <li><a href="/artificial_sapience_research.html">Artificial Sapience Research</a></li>
                    <li><a href="https://pro.maximilien.leclei.net" target="_blank" rel="noopener noreferrer">Professional Site</a></li>
                </ul>
            </nav>
        </div>
    </header>`;
}

// Generate social links HTML
function generateSocialLinks() {
  return `    <nav class="social-links">
        <a href="https://codeberg.org/maximilienleclei" class="social-link" target="_blank" rel="noopener noreferrer" title="Codeberg">
            <svg viewBox="0 0 4.233 4.233" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                <defs><linearGradient xlink:href="#cb-logo-mono__b" id="cb-logo-mono__c" x1="42519.285" x2="42575.336" y1="-7078.789" y2="-6966.931" gradientUnits="userSpaceOnUse"/><linearGradient id="cb-logo-mono__b"><stop offset="0" style="stop-color:#fff;stop-opacity:0"/><stop offset=".495" style="stop-color:#fff;stop-opacity:.3"/><stop offset="1" style="stop-color:#fff;stop-opacity:.3"/></linearGradient></defs>
                <path d="M42519.285-7078.79a.76.568 0 0 0-.738.675l33.586 125.888a87.2 87.2 0 0 0 39.381-33.763l-71.565-92.52a.76.568 0 0 0-.664-.28" style="fill:url(#cb-logo-mono__c)" transform="translate(-1030.156 172.97)scale(.02428)"/>
                <path d="M11249.461-1883.696c-12.74 0-23.067 10.327-23.067 23.067 0 4.334 1.22 8.58 3.522 12.251l19.232-24.863c.138-.18.486-.18.624 0l19.233 24.864a23.07 23.07 0 0 0 3.523-12.252c0-12.74-10.327-23.067-23.067-23.067" transform="translate(-1030.156 172.97)scale(.09176)"/>
            </svg>
        </a>

        <a href="https://github.com/maximilienleclei" class="social-link" target="_blank" rel="noopener noreferrer" title="GitHub">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
        </a>

        <a href="https://www.reddit.com/user/maximilienleclei/" class="social-link" target="_blank" rel="noopener noreferrer" title="Reddit">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
            </svg>
        </a>
    </nav>`;
}

// Generate complete HTML page
function generateHTMLPage(content, metadata) {
  const {
    title = 'Maximilien Le Cleï',
    description = 'Personal website',
    iconPath = '',
    cssPath = ''
  } = metadata;

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${description}">
    <meta name="author" content="Maximilien Le Cleï">
    <title>${title}</title>
    <link rel="icon" type="image/png" href="${iconPath}image/image.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="${cssPath}styles.css">
</head>
<body>
${generateHeader(iconPath)}

${generateSocialLinks()}

    <main>
${content}
    </main>
</body>
</html>
`;
}

// Generate homepage
function generateHomepage(unitFiles) {
  console.log('Generating homepage...');

  const mainMd = readMarkdown(path.join(MARKDOWN_DIR, 'main.md'));
  const introHTML = markdownToHTML(mainMd);

  const sortedUnits = unitFiles
    .map(file => ({
      num: extractUnitNumber(file),
      markdown: readMarkdown(path.join(UNITS_DIR, file))
    }))
    .filter(unit => unit.num > 0)
    .sort((a, b) => a.num - b.num);

  const unitPostsHTML = sortedUnits.map((unit, index) => {
    const title = extractTitle(unit.markdown);
    const content = markdownToHTML(unit.markdown);
    const contentWithoutTitle = content.replace(/<h1>.*?<\/h1>/, '');
    const separator = index < sortedUnits.length - 1 ? '            <hr class="blog-separator">\n\n' : '';

    return `            <article class="blog-post" id="${unit.num}">
                <h2><a href="/#${unit.num}" class="blog-post-title">${title}</a></h2>
                <div class="blog-content">
${contentWithoutTitle}                </div>
                <a href="#contents" class="back-to-contents">↑ Units</a>
            </article>

${separator}`;
  }).join('');

  const tocHTML = sortedUnits.map(unit => {
    const title = extractTitle(unit.markdown);
    const m = title.match(/^(\d+)\.\s*(.*)$/);
    const label = m
      ? `<span class="toc-num">${m[1]}</span><span class="toc-title">${m[2]}</span>`
      : `<span class="toc-title">${title}</span>`;
    return `                <li><a href="#${unit.num}">${label}</a></li>\n`;
  }).join('');

  const content = `        <section class="introduction">
${introHTML}        </section>

        <nav class="unit-toc" id="contents">
            <h2>Units</h2>
            <ul>
${tocHTML}            </ul>
        </nav>

        <section class="blog-posts" id="units">
${unitPostsHTML}        </section>`;

  const html = generateHTMLPage(content, {
    title: 'Maximilien Le Cleï',
    description: 'Personal website'
  });

  fs.writeFileSync('index.html', html);
  console.log('✓ Generated index.html');
}

// Generate research page
function generateResearchPage() {
  console.log('Generating artificial sapience research page...');

  const researchMd = readMarkdown(RESEARCH_FILE);
  const researchHTML = markdownToHTML(researchMd);
  const content = `        <article class="tech-approach">
${researchHTML}        </article>`;

  const html = generateHTMLPage(content, {
    title: 'Artificial Sapience Research - Maximilien Le Cleï',
    description: 'Artificial Sapience Research'
  });

  fs.writeFileSync('artificial_sapience_research.html', html);
  console.log('✓ Generated artificial_sapience_research.html');
}

// Generate Personal Computers Setup page
function generateSetupPage() {
  console.log('Generating setup page...');

  const setupMd = readMarkdown(SETUP_FILE);
  const setupHTML = markdownToHTML(setupMd);
  const content = `        <article class="tech-approach">
${setupHTML}        </article>`;

  const html = generateHTMLPage(content, {
    title: 'Personal Computers Setup - Maximilien Le Cleï',
    description: 'Personal Computers Setup'
  });

  fs.writeFileSync('setup.html', html);
  console.log('✓ Generated setup.html');
}

function main() {
  console.log('Starting HTML generation from markdown...\n');

  const unitFiles = fs.readdirSync(UNITS_DIR)
    .filter(f => f.endsWith('.md') && f !== 'drafts.md')
    .sort();

  console.log(`Found ${unitFiles.length} units\n`);

  generateHomepage(unitFiles);
  generateSetupPage();
  generateResearchPage();

  console.log('\n✅ All HTML files generated successfully!');
}

try {
  main();
} catch (error) {
  console.error('❌ Error generating HTML:', error);
  process.exit(1);
}
