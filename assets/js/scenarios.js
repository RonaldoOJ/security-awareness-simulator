const scenarios = [
  {
    id: 1,
    level: 1,
    title: "Suspicious Email Attachment",
    description: "You receive an unexpected email with a ZIP attachment.",
    options: [
      { text: "Open the attachment", correct: false },
      { text: "Verify sender and scan file", correct: true },
      { text: "Forward to coworkers", correct: false }
    ]
  },
  {
    id: 2,
    level: 1,
    title: "Public Wi-Fi Usage",
    description: "You connect to free Wi-Fi at an airport.",
    options: [
      { text: "Access corporate VPN", correct: true },
      { text: "Login to internal systems", correct: false },
      { text: "Disable firewall", correct: false }
    ]
  },
  {
    id: 6,
    level: 2,
    title: "Fake DocuSign Email",
    description: "An email claims you must sign a document urgently.",
    options: [
      { text: "Click link immediately", correct: false },
      { text: "Verify sender domain", correct: true },
      { text: "Reply asking details", correct: false }
    ]
  },
  {
    id: 11,
    level: 3,
    title: "MFA Fatigue Attack",
    description: "You receive multiple MFA push notifications unexpectedly.",
    options: [
      { text: "Approve to stop them", correct: false },
      { text: "Deny and report incident", correct: true },
      { text: "Ignore notifications", correct: false }
    ]
  },
  {
    id: 18,
    level: 4,
    title: "OAuth App Persistence",
    description: "A third-party OAuth app has extensive permissions.",
    options: [
      { text: "Remove and rotate tokens", correct: true },
      { text: "Ignore trusted app", correct: false },
      { text: "Disable MFA", correct: false }
    ]
  }
];
