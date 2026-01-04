// IRA FORCE Developer Portal - Main JavaScript

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    initSearch();
    initCodeCopy();
    initSmoothScroll();
    initActiveNavigation();
    initTableOfContents();
});

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchModal = document.getElementById('search-modal');
    const modalSearchInput = document.getElementById('modal-search-input');
    const searchResults = document.getElementById('search-results');
    const backdrop = document.querySelector('.search-modal-backdrop');

    // Keyboard shortcut to open search
    document.addEventListener('keydown', function(e) {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            openSearchModal();
        }
        if (e.key === 'Escape') {
            closeSearchModal();
        }
    });

    // Click on search input opens modal
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            openSearchModal();
        });
    }

    // Close on backdrop click
    if (backdrop) {
        backdrop.addEventListener('click', closeSearchModal);
    }

    // Search input handler
    if (modalSearchInput) {
        modalSearchInput.addEventListener('input', debounce(performSearch, 200));
    }

    function openSearchModal() {
        if (searchModal) {
            searchModal.classList.add('active');
            modalSearchInput.focus();
            document.body.style.overflow = 'hidden';
        }
    }

    function closeSearchModal() {
        if (searchModal) {
            searchModal.classList.remove('active');
            document.body.style.overflow = '';
            if (modalSearchInput) {
                modalSearchInput.value = '';
            }
            if (searchResults) {
                searchResults.innerHTML = '<div class="search-hint">Start typing to search...</div>';
            }
        }
    }

    window.closeSearchModal = closeSearchModal;
}

// Perform search against documentation index
function performSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const searchResults = document.getElementById('search-results');
    
    if (!query) {
        searchResults.innerHTML = '<div class="search-hint">Start typing to search...</div>';
        return;
    }

    const results = searchIndex.filter(item => {
        return item.title.toLowerCase().includes(query) || 
               item.description.toLowerCase().includes(query) ||
               item.keywords.some(k => k.toLowerCase().includes(query));
    });

    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-hint">No results found for "' + escapeHtml(query) + '"</div>';
        return;
    }

    const html = results.map(item => `
        <a href="${item.url}" class="search-result-item" onclick="closeSearchModal()">
            <div class="result-title">${highlightMatch(item.title, query)}</div>
            <div class="result-path">${item.path}</div>
        </a>
    `).join('');

    searchResults.innerHTML = html;
}

// Code Copy Functionality
function initCodeCopy() {
    // Using onclick in HTML, but this provides fallback
}

function copyCode(button) {
    const codeBlock = button.closest('.code-block');
    const code = codeBlock.querySelector('code');
    const text = code.textContent;

    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.innerHTML;
        button.classList.add('copied');
        button.innerHTML = `
            <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
            </svg>
            Copied!
        `;
        
        setTimeout(() => {
            button.classList.remove('copied');
            button.innerHTML = originalText;
        }, 2000);
    });
}

// Make copyCode global
window.copyCode = copyCode;

// Smooth Scroll for Anchor Links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 100;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Active Navigation State
function initActiveNavigation() {
    const currentPath = window.location.pathname;
    const sidebarLinks = document.querySelectorAll('.sidebar-links a');
    
    sidebarLinks.forEach(link => {
        const linkPath = new URL(link.href, window.location.origin).pathname;
        if (currentPath === linkPath || currentPath.endsWith(linkPath)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Table of Contents Active State
function initTableOfContents() {
    const toc = document.querySelector('.toc');
    if (!toc) return;

    const tocLinks = toc.querySelectorAll('a');
    const headings = document.querySelectorAll('.doc-content h2');

    if (headings.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id || entry.target.textContent.toLowerCase().replace(/\s+/g, '-');
                tocLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-100px 0px -80% 0px'
    });

    headings.forEach(heading => {
        if (!heading.id) {
            heading.id = heading.textContent.toLowerCase().replace(/\s+/g, '-');
        }
        observer.observe(heading);
    });
}

// Utility: Debounce
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Utility: Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Utility: Highlight Match
function highlightMatch(text, query) {
    const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

// Utility: Escape RegExp
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Mobile Menu Toggle
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

window.toggleSidebar = toggleSidebar;
