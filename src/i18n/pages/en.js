// English text for the pages other than the home page
export default {
  // Titles and descriptions shown by search engines
  meta: {
    home: {
      title: "Web Developer, Graphic Designer & Video Editor in Chad | Willy Dev",
      description: "Willy Dev builds websites, web and mobile apps, logos and brand identities, and edits videos in N'Djamena, Chad, for local and international clients."
    },
    portfolio: {
      title: "Portfolio: Websites, Apps, Design and Video | Willy Dev",
      description: "Work by Willy Dev in N'Djamena, Chad: websites, web and mobile apps, logos, brand identities and video editing for companies and associations."
    },
    quote: {
      title: "Estimate the Cost of Your Website or App in Chad | Willy Dev",
      description: "Free, instant cost estimate for a website, app, logo or video edit in N'Djamena, Chad. Prices in CFA francs, then a precise quote on WhatsApp."
    },
    booking: {
      title: "Book a Free Discovery Call | Willy Dev",
      description: "Book a free 15-minute call with Willy Dev to talk about your website, app, logo or video. Based in N'Djamena, Chad, working worldwide."
    },
    audit: {
      title: "Free Website Audit: Speed, Google, Mobile | Willy Dev",
      description: "Test your website for free: mobile speed, Google SEO, accessibility and security. Instant report and advice from a developer in N'Djamena, Chad."
    }
  },
  // Service pages
  sp: {
    quote: "Get a free quote",
    estimate: "Estimate the price online",
    prices: "Prices",
    from: "from",
    options: "Options",
    note: "Indicative starting prices. The precise quote is free.",
    portfolio: "See the whole portfolio",
    faq: "Frequently asked questions",
    read: "Read also:",
    others: "My other services",
    home: "Home"
  },
  // Portfolio categories and built-in projects (by id), French elsewhere
  categories: {
    "Réseaux sociaux": "Social media",
    "Affiche & flyer": "Posters & flyers",
    "Carte de visite": "Business cards",
    Logo: "Logo",
    "Identité visuelle": "Brand identity",
    Packaging: "Packaging",
    "Roll-up & signalétique": "Roll-ups & signage",
    "Spot publicitaire": "Commercials",
    Clip: "Music videos",
    "Événementiel": "Events",
    "Motion design": "Motion design"
  },
  projects: {
    "1": {
      title: "Dynamic quiz platform",
      type: "Web application",
      description: "Students practise by subject with real-time scoring"
    },
    "2": {
      title: "Local online store",
      type: "Online store",
      description: "Online shop with mobile payment and stock management"
    },
    "3": {
      title: "Creative portfolio",
      type: "Showcase website",
      description: "Modern portfolio site with animations and responsive design"
    },
    "4": {
      title: "Admin dashboard",
      type: "SaaS application",
      description: "Administration dashboard with charts and analytics"
    },
    "5": {
      title: "Booking app",
      type: "Web application",
      description: "Real-time room booking system"
    },
    "6": {
      title: "REST API platform",
      type: "Backend",
      description: "Complete RESTful API with authentication and documentation"
    }
  },
  dateLocale: 'en-GB',
  pf: {
    made: "{category} for {client}",
    eyebrow: 'Portfolio', title: 'All my work', jump: 'Portfolio sections', soon: 'Soon', all: 'All',
    text: 'Websites, web and mobile apps, graphic design and video editing: a selection of projects made for my clients.',
    sectionDev: 'Development', sectionDesign: 'Graphic design', sectionVideo: 'Video editing', sectionBa: 'Before / after',
    devEyebrow: 'Development', devTitle: 'Websites and web & mobile apps', devText: 'Showcase sites, online stores, web and mobile apps, dashboards and APIs.',
    designEyebrow: 'Graphic design', designTitle: 'Visuals, flyers and communication materials', designText: 'Social media posts and covers, flyers, business cards and visual identities.',
    designEmptyTitle: 'Work coming soon', designEmptyText: 'Logos, visual identities and graphic materials made for my clients will be here very soon.',
    videoEyebrow: 'Video editing', videoTitle: 'Commercials, clips and social media videos', videoText: 'Editing, motion design, commercials and short content for Facebook, Instagram and TikTok.',
    videoEmptyTitle: 'Videos coming soon', videoEmptyText: 'Commercials, clips and edits made for my clients will be here very soon.',
    baEyebrow: 'Before / after', baTitle: 'The difference, in one slide', baText: 'Drag the slider to compare the original version with the result.',
    baBefore: 'Before', baAfter: 'After', baCompare: 'Compare before and after: {title}',
    cta: "Let's talk about your project", close: 'Close', play: 'Play the video: {title}', zoom: 'Enlarge: {title}',
  },
  notFound: { title: 'Page not found', text: 'This address does not exist or has moved.', home: 'Back to the home page' },
  post: { by: 'By Willy Dev', read: '{t} read', quote: 'Ask for a free quote', more: 'Read also' },
  quote: {
    eyebrow: 'Free quote', title: 'Estimate the cost of your project',
    step1: 'Which project?', step2: 'How many pages?', options: 'Any options?', delay: 'Which timeline?',
    from: 'From {price}', page: 'page', pages: 'pages', less: 'One page less', more: 'One page more',
    pagesHelp: '{n} pages included, then {price} per extra page. E.g. home, about, services, gallery, contact.',
    extraPages: '{n} extra page(s)', estimate: 'Indicative estimate', to: 'to',
    name: 'Your name (optional)', details: 'A few words about the project (optional)', send: 'Get my quote on WhatsApp',
    note: 'No-obligation estimate. The final price depends on your exact needs: I reply with a detailed, free quote.',
  },
  booking: {
    eyebrow: 'Discovery call', title: 'Book a free call',
    step1: 'Choose a day', loading: 'Loading availability…', none: 'No free slot at the moment: write to me directly on WhatsApp.',
    step2: 'Choose a time', tz: "N'Djamena time", yourInfo: 'Your details', at: 'at',
    name: 'Name *', phone: 'Phone / WhatsApp *', email: 'Email', topic: 'Topic', choose: 'Choose…', message: 'Your project in a few words',
    confirm: 'Confirm the appointment', pick: 'Choose a time slot', sending: 'Booking…',
    error: 'The booking failed. Try again or write to me on WhatsApp.',
    doneEyebrow: 'Appointment', doneTitle: "You're booked!",
    doneText: "Your discovery call is scheduled for {when} (N'Djamena time). I'll call you at {phone}.", notifyWa: 'Let me know on WhatsApp',
  },
  audit: {
    eyebrow: 'Free audit', title: 'Is your website fast and well ranked on Google?',
    text: "Enter your website address: in under a minute you'll know if it loads fast on mobile, if it's well ranked and what to fix.",
    url: 'Website address', analyze: 'Analyse', analyzing: 'Analysing…',
    off: 'The automatic analysis is temporarily unavailable.', offLink: 'Ask me for an audit on WhatsApp', offEnd: ", it's free.",
    loadingTitle: 'Analysing…', loadingText: 'Google is loading your site on a simulated phone. This takes 20 to 60 seconds.',
    error: 'The analysis failed, please try again.',
    secure: 'Secure connection (HTTPS).', insecure: 'Warning: the site is not secure (no HTTPS). Browsers show this to visitors.',
    mobile: 'Measured on mobile, slow 4G connection.', shot: 'Preview of the site on mobile',
    scores: { performance: 'Speed', seo: 'Google ranking', accessibility: 'Accessibility', bestPractices: 'Best practices' },
    cats: { performance: 'Speed', seo: 'Google', accessibility: 'Accessibility', 'best-practices': 'Quality' },
    verdict: { good: 'Very good', mid: 'Needs work', bad: 'Poor', na: 'Not measured' },
    loadTitle: 'Loading times', fixTitle: 'Fix first', nothing: 'Nothing important to report: well done!',
    ctaTitle: "I'll fix all this for you", ctaText: "Send me this report: I'll tell you for free what can be done and at what price.", ctaBtn: 'Send on WhatsApp',
  },
  client: {
    kicker: 'Client space', progress: 'Progress: {n}%', start: 'Start', due: 'Planned delivery', amount: 'Project amount',
    rest: 'Left to pay', paidOff: 'Paid in full ✓', steps: 'Project steps', stepsEmpty: 'Steps will be added very soon.',
    status: { todo: 'Upcoming', doing: 'In progress', review: 'To approve', done: 'Done' },
    validated: 'Approved on {date}', approve: 'Approve this step', approveConfirm: 'Approve the step "{title}"?',
    files: 'Files', filesEmpty: 'Mockups and deliverables will appear here.', docs: 'Quotes & invoices', quote: 'Quote', invoice: 'Invoice',
    messages: 'Messages', messagesEmpty: 'A question or a comment on a mockup? Write here, Willy is notified.',
    you: 'You', placeholder: 'Your message…', send: 'Send', error: 'Action failed, please try again.',
    reviewTitle: 'Your opinion matters', reviewHelp: 'The project is finished: in a few words, how was our collaboration? Your review helps other clients choose.',
    reviewPending: 'Thank you! Your review will be published after a quick check. You can still edit it.',
    rating: 'Rating', star: '{n} star(s)', yourReview: 'Your review', role: 'Your role (optional)', rolePh: "E.g. Manager, N'Djamena shop",
    reviewSend: 'Send my review', reviewUpdate: 'Update my review', thanksTitle: 'Thank you for your review!', thanksText: "It's published on willydev.online.",
  },
  doc: {
    pdf: 'Download as PDF', accept: 'Accept the quote', acceptConfirm: 'Accept this quote? Willy will be notified and will contact you to get started.',
    accepted: 'Quote accepted, thank you!', question: 'A question?', hint: 'Tip: in the print window, choose "Save as PDF".',
    error: 'The quote could not be accepted.',
  },
};
