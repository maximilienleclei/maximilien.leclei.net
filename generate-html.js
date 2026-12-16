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
const BITCOIN_FILE = path.join(MARKDOWN_DIR, 'bitcoin.md');
const SIGNAL_FILE = path.join(MARKDOWN_DIR, 'signal.md');
const WECHAT_FILE = path.join(MARKDOWN_DIR, 'wechat.md');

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

        <a href="https://bsky.app/profile/maximilienleclei.bsky.social" class="social-link bluesky-link" target="_blank" rel="noopener noreferrer" title="Bluesky">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026"/>
            </svg>
        </a>

        <a href="https://x.com/maximilien_lc" class="social-link" target="_blank" rel="noopener noreferrer" title="X">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
        </a>

        <a href="https://www.threads.com/@maximilienleclei" class="social-link threads-link" target="_blank" rel="noopener noreferrer" title="Threads">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.3 11.3c-.1 0-.2-.1-.2-.1-.1-2.6-1.5-4-3.9-4-1.4 0-2.6.6-3.3 1.7l1.3.9c.5-.8 1.4-1 2-1 .8 0 1.4.2 1.7.7.3.3.5.8.5 1.3-.7-.1-1.4-.2-2.2-.1-2.2.1-3.7 1.4-3.6 3.2 0 .9.5 1.7 1.3 2.2.7.4 1.5.6 2.4.6 1.2-.1 2.1-.5 2.7-1.3.5-.6.8-1.4.9-2.4.6.3 1 .8 1.2 1.3.4.9.4 2.4-.8 3.6-1.1 1.1-2.3 1.5-4.3 1.5-2.1 0-3.8-.7-4.8-2S5.7 14.3 5.7 12c0-2.3.5-4.1 1.5-5.4 1.1-1.3 2.7-2 4.8-2 2.2 0 3.8.7 4.9 2 .5.7.9 1.5 1.2 2.5l1.5-.4c-.3-1.2-.8-2.2-1.5-3.1-1.3-1.7-3.3-2.6-6-2.6-2.6 0-4.7.9-6 2.6C4.9 7.2 4.3 9.3 4.3 12s.6 4.8 1.9 6.4c1.4 1.7 3.4 2.6 6 2.6 2.3 0 4-.6 5.3-2 1.8-1.8 1.7-4 1.1-5.4-.4-.9-1.2-1.7-2.3-2.3zm-4 3.8c-1 .1-2-.4-2-1.3 0-.7.5-1.5 2.1-1.6h.5c.6 0 1.1.1 1.6.2-.2 2.3-1.3 2.7-2.2 2.7z"/>
            </svg>
        </a>

        <a href="https://www.instagram.com/maximilienleclei/" class="social-link instagram-link" target="_blank" rel="noopener noreferrer" title="Instagram">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
        </a>

        <a href="https://www.tiktok.com/@maximilienleclei" class="social-link" target="_blank" rel="noopener noreferrer" title="TikTok">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
            </svg>
        </a>

        <a href="https://www.facebook.com/maximilienlc/" class="social-link" target="_blank" rel="noopener noreferrer" title="Facebook">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
        </a>

        <a href="https://www.reddit.com/user/maximilienleclei/" class="social-link" target="_blank" rel="noopener noreferrer" title="Reddit">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
            </svg>
        </a>

        <a href="https://discord.com/users/maximilienleclei" class="social-link" target="_blank" rel="noopener noreferrer" title="Discord">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
        </a>

        <button type="button" class="social-link" popovertarget="signal-popup" title="Signal">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0q-.934 0-1.83.139l.17 1.111a11 11 0 0 1 3.32 0l.172-1.111A12 12 0 0 0 12 0M9.152.34A12 12 0 0 0 5.77 1.742l.584.961a10.8 10.8 0 0 1 3.066-1.27zm5.696 0-.268 1.094a10.8 10.8 0 0 1 3.066 1.27l.584-.962A12 12 0 0 0 14.848.34M12 2.25a9.75 9.75 0 0 0-8.539 14.459c.074.134.1.292.064.441l-1.013 4.338 4.338-1.013a.62.62 0 0 1 .441.064A9.7 9.7 0 0 0 12 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25m-7.092.068a12 12 0 0 0-2.59 2.59l.909.664a11 11 0 0 1 2.345-2.345zm14.184 0-.664.909a11 11 0 0 1 2.345 2.345l.909-.664a12 12 0 0 0-2.59-2.59M1.742 5.77A12 12 0 0 0 .34 9.152l1.094.268a10.8 10.8 0 0 1 1.269-3.066zm20.516 0-.961.584a10.8 10.8 0 0 1 1.27 3.066l1.093-.268a12 12 0 0 0-1.402-3.383M.138 10.168A12 12 0 0 0 0 12q0 .934.139 1.83l1.111-.17A11 11 0 0 1 1.125 12q0-.848.125-1.66zm23.723.002-1.111.17q.125.812.125 1.66c0 .848-.042 1.12-.125 1.66l1.111.172a12.1 12.1 0 0 0 0-3.662M1.434 14.58l-1.094.268a12 12 0 0 0 .96 2.591l-.265 1.14 1.096.255.36-1.539-.188-.365a10.8 10.8 0 0 1-.87-2.35m21.133 0a10.8 10.8 0 0 1-1.27 3.067l.962.584a12 12 0 0 0 1.402-3.383zm-1.793 3.848a11 11 0 0 1-2.345 2.345l.664.909a12 12 0 0 0 2.59-2.59zm-19.959 1.1L.357 21.48a1.8 1.8 0 0 0 2.162 2.161l1.954-.455-.256-1.095-1.953.455a.675.675 0 0 1-.81-.81l.454-1.954zm16.832 1.769a10.8 10.8 0 0 1-3.066 1.27l.268 1.093a12 12 0 0 0 3.382-1.402zm-10.94.213-1.54.36.256 1.095 1.139-.266c.814.415 1.683.74 2.591.961l.268-1.094a10.8 10.8 0 0 1-2.35-.869zm3.634 1.24-.172 1.111a12.1 12.1 0 0 0 3.662 0l-.17-1.111q-.812.125-1.66.125a11 11 0 0 1-1.66-.125"/>
            </svg>
        </button>

        <button type="button" class="social-link" popovertarget="wechat-popup" title="WeChat">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
            </svg>
        </button>

        <a href="https://liberapay.com/maximilienleclei/" class="social-link" target="_blank" rel="noopener noreferrer" title="Liberapay">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.32 0A2.321 2.321 0 0 0 0 2.32v19.36A2.321 2.321 0 0 0 2.32 24h19.36A2.32 2.32 0 0 0 24 21.68V2.32A2.32 2.32 0 0 0 21.68 0zm9.208 3.98l-2.27 9.405a2.953 2.953 0 0 0-.073.539.853.853 0 0 0 .09.432.7.7 0 0 0 .334.302c.157.077.378.126.661.147l-.49 2.008c-.772 0-1.38-.1-1.82-.3-.441-.203-.757-.477-.947-.826a2.391 2.391 0 0 1-.278-1.2c.005-.452.068-.933.188-1.445l2.074-8.67zm3.9 3.888c.61 0 1.135.092 1.576.277.44.185.802.438 1.085.76.283.32.493.696.629 1.126.136.43.204.89.204 1.379v.001c0 .794-.13 1.52-.392 2.179a5.16 5.16 0 0 1-1.086 1.706 4.84 4.84 0 0 1-1.665 1.118c-.648.267-1.353.4-2.114.4-.37 0-.74-.033-1.11-.098l-.735 2.956H9.403l2.71-11.298c.435-.13.934-.248 1.494-.351a10.045 10.045 0 0 1 1.821-.155zm-.31 2.041a4.67 4.67 0 0 0-.98.098l-1.143 4.752c.185.044.413.065.685.065.425 0 .812-.079 1.16-.237a2.556 2.556 0 0 0 .89-.661c.244-.283.435-.623.571-1.02a4.03 4.03 0 0 0 .204-1.315c0-.468-.104-.865-.31-1.192-.207-.326-.566-.49-1.077-.49z"/>
            </svg>
        </a>

        <a href="https://ko-fi.com/maximilienleclei" class="social-link" target="_blank" rel="noopener noreferrer" title="Ko-fi">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.351 2.715c-2.7 0-4.986.025-6.83.26C2.078 3.285 0 5.154 0 8.61c0 3.506.182 6.13 1.585 8.493 1.584 2.701 4.233 4.182 7.662 4.182h.83c4.209 0 6.494-2.234 7.637-4a9.5 9.5 0 0 0 1.091-2.338C21.792 14.688 24 12.22 24 9.208v-.415c0-3.247-2.13-5.507-5.792-5.87-1.558-.156-2.65-.208-6.857-.208m0 1.947c4.208 0 5.09.052 6.571.182 2.624.311 4.13 1.584 4.13 4v.39c0 2.156-1.792 3.844-3.87 3.844h-.935l-.156.649c-.208 1.013-.597 1.818-1.039 2.546-.909 1.428-2.545 3.064-5.922 3.064h-.805c-2.571 0-4.831-.883-6.078-3.195-1.09-2-1.298-4.155-1.298-7.506 0-2.181.857-3.402 3.012-3.714 1.533-.233 3.559-.26 6.39-.26m6.547 2.287c-.416 0-.65.234-.65.546v2.935c0 .311.234.545.65.545 1.324 0 2.051-.754 2.051-2s-.727-2.026-2.052-2.026m-10.39.182c-1.818 0-3.013 1.48-3.013 3.142 0 1.533.858 2.857 1.949 3.897.727.701 1.87 1.429 2.649 1.896a1.47 1.47 0 0 0 1.507 0c.78-.467 1.922-1.195 2.623-1.896 1.117-1.039 1.974-2.364 1.974-3.897 0-1.662-1.247-3.142-3.039-3.142-1.065 0-1.792.545-2.338 1.298-.493-.753-1.246-1.298-2.312-1.298"/>
            </svg>
        </a>

        <button type="button" class="social-link" popovertarget="bitcoin-popup" title="Bitcoin">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.548v-.002zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.705-.167-1.064-.25l.526-2.127-1.32-.33-.54 2.165c-.285-.067-.565-.132-.84-.2l-1.815-.45-.35 1.407s.975.225.955.236c.535.136.63.486.615.766l-1.477 5.92c-.075.166-.24.406-.614.314.015.02-.96-.24-.96-.24l-.66 1.51 1.71.426.93.242-.54 2.19 1.32.327.54-2.17c.36.1.705.19 1.05.273l-.51 2.154 1.32.33.545-2.19c2.24.427 3.93.257 4.64-1.774.57-1.637-.03-2.58-1.217-3.196.854-.193 1.5-.76 1.68-1.93h.01zm-3.01 4.22c-.404 1.64-3.157.75-4.05.53l.72-2.9c.896.23 3.757.67 3.33 2.37zm.41-4.24c-.37 1.49-2.662.735-3.405.55l.654-2.64c.744.18 3.137.524 2.75 2.084v.006z"/>
            </svg>
        </button>
    </nav>`;
}

// Generate a popup opened by a social icon (native popover, no JavaScript)
function generatePopup(id, label, markdownFile) {
  return `    <div id="${id}-popup" class="popup" popover role="dialog" aria-label="${label}">
        <button type="button" class="popup-close" popovertarget="${id}-popup" popovertargetaction="hide" aria-label="Close">×</button>
        <div class="tech-approach">
${markdownToHTML(readMarkdown(markdownFile))}        </div>
    </div>`;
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

${generatePopup('signal', 'Signal', SIGNAL_FILE)}

${generatePopup('wechat', 'WeChat', WECHAT_FILE)}

${generatePopup('bitcoin', 'Bitcoin', BITCOIN_FILE)}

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

// Generate Bitcoin page
function generateBitcoinPage() {
  console.log('Generating bitcoin page...');

  const bitcoinMd = readMarkdown(BITCOIN_FILE);
  const bitcoinHTML = markdownToHTML(bitcoinMd);
  const content = `        <article class="tech-approach">
${bitcoinHTML}        </article>`;

  const html = generateHTMLPage(content, {
    title: 'Bitcoin - Maximilien Le Cleï',
    description: 'Bitcoin'
  });

  fs.writeFileSync('bitcoin.html', html);
  console.log('✓ Generated bitcoin.html');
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
  generateBitcoinPage();

  console.log('\n✅ All HTML files generated successfully!');
}

try {
  main();
} catch (error) {
  console.error('❌ Error generating HTML:', error);
  process.exit(1);
}
