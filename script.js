/* All Things Kathak (ATK) Wireframe Interactions */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- Navigation & Routing ---
  const validPages = ['home', 'research', 'conversations', 'archives', 'events', 'performances', 'book-a-session'];
  const pageSections = document.querySelectorAll('.page-section');
  const navLiElements = document.querySelectorAll('.nav-links li');
  const navLinks = document.querySelectorAll('.nav-links a');
  const mobileMenu = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.hamburger');

  function navigate() {
    let hash = window.location.hash.substring(1);
    
    // Default to home if no hash or invalid hash
    if (!hash || !validPages.includes(hash)) {
      hash = 'home';
      window.location.hash = '#home';
      return;
    }

    // Toggle active section
    pageSections.forEach(section => {
      if (section.id === hash) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    });

    // Update active navbar state
    navLiElements.forEach(li => {
      const link = li.querySelector('a');
      if (link && link.getAttribute('href') === `#${hash}`) {
        li.classList.add('active');
      } else {
        li.classList.remove('active');
      }
    });

    // Close mobile menu if open
    mobileMenu.classList.remove('mobile-open');
    hamburger.textContent = 'MENU';

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Conversations Pop-up check
    if (hash === 'conversations') {
      checkConversationsModal();
    }
  }

  // Listen to hash change
  window.addEventListener('hashchange', navigate);
  // Initial navigation
  navigate();

  // --- Mobile Hamburger Menu Toggle ---
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('mobile-open');
    if (mobileMenu.classList.contains('mobile-open')) {
      hamburger.textContent = '✕ CLOSE';
    } else {
      hamburger.textContent = 'MENU';
    }
  });


  // --- Modals Generic Management ---
  const modalOverlays = document.querySelectorAll('.modal-overlay');
  const modalCloseButtons = document.querySelectorAll('.modal-close');

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('visible');
      document.body.style.overflow = 'hidden'; // Lock background scrolling
    }
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('visible');
      document.body.style.overflow = 'auto'; // Restore scrolling
    }
  }

  // Close modals on clicking close buttons
  modalCloseButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal-overlay');
      if (modal) {
        closeModal(modal.id);
      }
    });
  });

  // Close modals on clicking overlay background
  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay.id);
      }
    });
  });


  // --- Conversations Page: Upcoming Townhall Modal ---
  function checkConversationsModal() {
    // Show only once per browser session so it doesn't annoy the user
    if (!sessionStorage.getItem('townhall_modal_shown')) {
      setTimeout(() => {
        openModal('townhall-modal');
        sessionStorage.setItem('townhall_modal_shown', 'true');
      }, 500); // Small delay for smooth appearance
    }
  }

  // Trigger modal display manually if user wants to see it again (for testing)
  window.triggerTownhallModal = () => {
    sessionStorage.removeItem('townhall_modal_shown');
    openModal('townhall-modal');
  };


  // --- Conversations Page: Poster Click Overlay & Commenting ---
  const townhallData = {
    'townhall-1': {
      title: 'Kathak Townhall #1: Preserving Lineage',
      date: '10 February 2025',
      summary: 'A deep discussion on the lineage, oral traditions (Gharanas), and preserving historical manuscripts in the digital age. Speakers highlighted structural barriers in teaching legacy styles.',
      comments: [
        { author: 'RhythmNitya', date: '2025-02-11 10:15 AM', text: 'It was crucial to discuss the differences between Gharanas and how digitisation can support this.' },
        { author: 'Dr. Sen', date: '2025-02-11 02:40 PM', text: 'Thank you Siddhi for hosting. A copy of the transcript would be highly appreciated.' }
      ]
    },
    'townhall-2': {
      title: 'Kathak Townhall #2: Rhythm & Cross-Cultural Collaborations',
      date: '15 March 2025',
      summary: 'Exploring Kathak rhythmic structures (Tala) in collaboration with global percussive arts like tap dance and flamenco. Features breakdown of the standard 16-beat cycle (Teental).',
      comments: [
        { author: 'TapKathakFan', date: '2025-03-16 09:05 AM', text: 'The comparison between tatkar and tap steps was brilliant!' }
      ]
    },
    'townhall-3': {
      title: 'Kathak Townhall #3: The Role of Aesthetics in Contemporary Choreography',
      date: '20 April 2025',
      summary: 'This session addressed the transition of Kathak from courtly narratives to abstract contemporary presentations, exploring the tension between purism and experimentation.',
      comments: []
    }
  };

  let activePosterId = null;

  // Open Poster Detail Overlay
  window.openPosterDetail = (id) => {
    activePosterId = id;
    const data = townhallData[id];
    if (!data) return;

    // Populate modal elements
    document.getElementById('poster-modal-title').textContent = data.title;
    document.getElementById('poster-modal-date').textContent = `Date: ${data.date}`;
    document.getElementById('poster-modal-summary').textContent = data.summary;
    document.getElementById('poster-modal-img-label').textContent = `[LARGE POSTER - ${data.title.toUpperCase()}]`;

    renderComments();
    openModal('poster-detail-modal');
  };

  // Render comments for active poster
  function renderComments() {
    if (!activePosterId || !townhallData[activePosterId]) return;
    const data = townhallData[activePosterId];
    
    const commentsCountEl = document.getElementById('poster-comments-count');
    const commentsListEl = document.getElementById('poster-comments-list');
    
    // Update count
    commentsCountEl.textContent = `Comments (${data.comments.length})`;
    
    // Empty list
    commentsListEl.innerHTML = '';
    
    if (data.comments.length === 0) {
      commentsListEl.innerHTML = '<div style="color: #666; font-style: italic; font-size: 0.9rem;">No comments yet. Leave the first comment!</div>';
      return;
    }

    // Populate list
    data.comments.forEach(comment => {
      const item = document.createElement('div');
      item.className = 'comment-item';
      
      const meta = document.createElement('div');
      meta.className = 'comment-meta';
      meta.textContent = `@${comment.author} | ${comment.date}`;
      
      const body = document.createElement('div');
      body.className = 'comment-text';
      body.textContent = comment.text;
      
      item.appendChild(meta);
      item.appendChild(body);
      commentsListEl.appendChild(item);
    });
  }

  // Handle comment submission
  const commentForm = document.getElementById('poster-comment-form');
  const commentTextarea = document.getElementById('poster-comment-input');

  commentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!activePosterId || !townhallData[activePosterId]) return;
    
    const text = commentTextarea.value.trim();
    if (!text) return;

    // Add comment to store
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    townhallData[activePosterId].comments.push({
      author: 'User_Visitor',
      date: formattedDate,
      text: text
    });

    // Reset and render
    commentTextarea.value = '';
    renderComments();
  });


  // --- Events Page: Month Filtering & Details Modal ---
  const mockEvents = [
    {
      id: 'event-1',
      title: 'Kathak Mehfil in Mumbai',
      date: '10 June 2025',
      month: '2025-06',
      description: 'An intimate evening of traditional Kathak performances showcasing classical compositions and technical brilliance.',
      time: '06:30 PM',
      venue: 'Black Box Theatre, Mumbai',
      imageLabel: '[EVENT IMAGE - MEHFIL]',
      registerUrl: 'https://example.com/tickets/mehfil'
    },
    {
      id: 'event-2',
      title: 'Kathak & Rhythm Workshop',
      date: '22 June 2025',
      month: '2025-06',
      description: 'An intensive masterclass focusing on complex footwork (Tatkar) and rhythm structures (Layakari). Led by Siddhi and team.',
      time: '10:00 AM',
      venue: 'ATK Dance Studio, Mumbai',
      imageLabel: '[EVENT IMAGE - WORKSHOP]',
      registerUrl: 'https://example.com/register/rhythm-workshop'
    },
    {
      id: 'event-3',
      title: 'Kathak in Cinema Symposium',
      date: '15 May 2025',
      month: '2025-05',
      description: 'A panel discussion and video retrospective exploring Kathak\'s portrayal in early Bollywood cinema.',
      time: '04:00 PM',
      venue: 'Online via Zoom Conference',
      imageLabel: '[EVENT IMAGE - SYMPOSIUM]',
      registerUrl: 'https://example.com/register/symposium'
    },
    {
      id: 'event-4',
      title: 'Kathak Archive Digital Exhibition',
      date: '05 July 2025',
      month: '2025-07',
      description: 'A digital exhibition of vintage Kathak photographs, costume sketches, and rare historical manuscripts.',
      time: '11:00 AM',
      venue: 'National Archival Gallery, New Delhi',
      imageLabel: '[EVENT IMAGE - ARCHIVE]',
      registerUrl: 'https://example.com/tickets/exhibition'
    }
  ];

  const monthFilter = document.getElementById('event-month-filter');
  const eventListContainer = document.getElementById('events-list-container');

  function renderEvents(filterMonth) {
    eventListContainer.innerHTML = '';
    
    const filtered = mockEvents.filter(event => event.month === filterMonth);

    if (filtered.length === 0) {
      eventListContainer.innerHTML = `
        <div style="border: 1px dashed var(--color-border); padding: 30px; text-align: center; color: #555;">
          No events found for the selected month. Please choose another month.
        </div>`;
      return;
    }

    filtered.forEach(event => {
      const card = document.createElement('div');
      card.className = 'event-card';
      
      card.innerHTML = `
        <div class="wireframe-img event-img">
          <span>${event.imageLabel}</span>
        </div>
        <div class="event-card-content">
          <div class="event-card-header">
            <h3 style="margin-bottom: 0;">${event.title}</h3>
            <span style="font-family: var(--font-mono); font-size: 0.9rem; font-weight: bold;">[${event.date}]</span>
          </div>
          <p>${event.description}</p>
          <button onclick="openEventDetails('${event.id}')">View Details →</button>
        </div>
      `;
      eventListContainer.appendChild(card);
    });
  }

  // Filter events when dropdown changes
  if (monthFilter) {
    monthFilter.addEventListener('change', (e) => {
      renderEvents(e.target.value);
    });
    // Initial load: render June 2025 events by default
    renderEvents(monthFilter.value);
  }

  // Open Event Details Modal
  window.openEventDetails = (id) => {
    const event = mockEvents.find(e => e.id === id);
    if (!event) return;

    document.getElementById('event-modal-title').textContent = event.title;
    document.getElementById('event-modal-img-label').textContent = `[LARGE ${event.imageLabel.replace(/[\[\]]/g, '')}]`;
    document.getElementById('event-modal-date').textContent = event.date;
    document.getElementById('event-modal-time').textContent = event.time;
    document.getElementById('event-modal-venue').textContent = event.venue;
    document.getElementById('event-modal-description').textContent = event.description;
    
    // Wire up ticket link
    const ticketBtn = document.getElementById('event-modal-ticket-btn');
    ticketBtn.setAttribute('href', event.registerUrl);
    ticketBtn.setAttribute('target', '_blank');

    openModal('event-details-modal');
  };


  // --- Book a Session: Pricing Tier to Enquiry Form Pre-fill ---
  window.enquireTier = (tierName) => {
    // Navigate to Book a Session (in case we are not there, though we are on the same page)
    window.location.hash = '#book-a-session';
    
    // Focus the Enquiry Form and set the dropdown value
    const form = document.getElementById('enquiry-form');
    const typeSelect = document.getElementById('enquiry-type');
    
    if (typeSelect) {
      if (tierName === 'Tier 1') {
        typeSelect.value = 'collaboration'; // Marketing & Reviews
      } else if (tierName === 'Tier 2') {
        typeSelect.value = 'workshop'; // Workshops / Masterclass
      } else if (tierName === 'Tier 3') {
        typeSelect.value = 'performance'; // Performance Booking
      }
    }
    
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
      // Add a brief outline blink effect to highlight the form
      form.style.outline = '3px solid var(--color-border-dark)';
      setTimeout(() => {
        form.style.outline = 'none';
      }, 1500);
    }
  };


  // --- Form Submissions Handlers ---
  const enquiryForm = document.getElementById('enquiry-form');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('enquiry-name').value.trim();
      const org = document.getElementById('enquiry-org').value.trim();
      const type = document.getElementById('enquiry-type').value;
      const message = document.getElementById('enquiry-message').value.trim();

      if (!name || !message) {
        alert('Please fill out all required fields (Name and Message).');
        return;
      }

      alert(`[DEMO SUBMISSION SUCCESS]\n\nThank you, ${name}!\nYour enquiry regarding "${type.toUpperCase()}" has been submitted successfully.\n\nWe will get back to you shortly.`);
      enquiryForm.reset();
    });
  }


  // --- Action Buttons: File Downloads ---
  // Create an in-memory mock file download
  function downloadMockFile(filename, contentText) {
    const blob = new Blob([contentText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    // Revoke URL to save memory
    setTimeout(() => URL.revokeObjectURL(url), 100);
  }

  // Bind download actions
  const downloadScheduleBtn = document.getElementById('download-schedule-btn');
  if (downloadScheduleBtn) {
    downloadScheduleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const content = `================================================
ALL THINGS KATHAK (ATK) — CLASSES & PERFORMANCES
================================================
[WIRE FRAME WORK SHEET DOWNLOAD]

Current Schedule:
- Intermediate Kathak: Tuesdays & Thursdays (6:00 PM - 7:30 PM IST)
- Beginner Foundation: Saturdays (10:00 AM - 11:30 AM IST)

Location:
- ATK Studio, 3rd Floor, Kathak Bhavan, Mumbai

Fee Structure:
- Monthly Pass: ₹4,000
- Single drop-in: ₹600

Note: This is a placeholder file simulating a PDF download.
`;
      downloadMockFile('ATK_Classes_Schedule_2025.pdf', content);
    });
  }

  const downloadMediaKitBtn = document.getElementById('download-mediakit-btn');
  const footerMediaKitBtn = document.getElementById('footer-mediakit-btn');

  function downloadMediaKit(e) {
    e.preventDefault();
    const content = `================================================
ALL THINGS KATHAK (ATK) — PRESS KIT & PORTFOLIO 2025
================================================
[WIRE FRAME PORTFOLIO PREVIEW]

Founder: Siddhi
Focus: Documenting, researching, and archivating the Kathak lineage.

Press Contact: press@allthingskathak.org
Speaking Topics:
1. "The Cinematic Kathak: From Mujras to Modern Dance"
2. "Archival Practices for Living Performance Arts"
3. "The Mathematics of Tala: Rhythm Structures in Kathak"

Note: This is a placeholder file simulating a media kit PDF download.
`;
    downloadMockFile('ATK_Media_Kit_Portfolio_2025.pdf', content);
  }

  if (downloadMediaKitBtn) {
    downloadMediaKitBtn.addEventListener('click', downloadMediaKit);
  }
  if (footerMediaKitBtn) {
    footerMediaKitBtn.addEventListener('click', downloadMediaKit);
  }

  // --- Newsletter Form Submission Handler ---
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletter-email').value.trim();
      if (!email) return;
      alert(`[NEWSLETTER SIGN-UP SUCCESS]\n\nThank you!\n${email} has been successfully added to our mailing list.\n\nYou will receive a mock confirmation email shortly.`);
      newsletterForm.reset();
    });
  }

});
