export const github = 'https://github.com/Rijanaryal';
export const email = 'aryalreejan87@gmail.com';
export const linkedIn = 'https://www.linkedin.com/in/rijan-aryal-1162163a8';

export const projects = [
  {
    name: 'DevPulse', id: 'pulse', type: 'Developer tools',
    description: "I built a dashboard that checks websites and APIs every minute. It puts a slow response next to the latest deploy so I can see what changed.",
    stack: 'Next.js, Redis, PostgreSQL',
    notes: [
      ['Monitoring', 'Redis queues checks for background workers so a slow website can’t hold up the dashboard. PostgreSQL keeps the response times and incident history.'],
      ['Live updates', 'An Express API pushes changes to the dashboard over WebSockets. GitHub deployment events and Slack alerts help trace an outage from the first failed check to recovery.'],
      ['Running locally', 'I use Docker Compose to run the services together. The repository is private.']
    ]
  },
  {
    name: 'Nepal AI', id: 'nepal', type: 'Bilingual assistant',
    description: "Nepal AI lets people switch between Nepali and English, ask about a photo, and turn a conversation into a document.",
    stack: 'React, Express, PostgreSQL',
    repo: 'nepal-ai',
    notes: [
      ['Two languages', 'The interface switches between Nepali and English. Voice input and spoken answers offer another way to use the assistant.'],
      ['From chat to document', 'I added image questions, web search and document export so a conversation can become something you can share.'],
      ['Behind the screen', 'The React client talks to an Express server, which handles model requests. PostgreSQL supports accounts.']
    ]
  },
  {
    name: 'ASCOL CSIT Hub', id: 'ascol', type: 'Campus platform',
    description: 'A student project for my campus in Kathmandu. Students can find semester resources and pick up assignments that teachers post.',
    stack: 'Next.js, Prisma, MongoDB',
    repo: 'ascol-csit-hub',
    notes: [
      ['On campus', 'I wanted a single place to look for coursework at Amrit Science Campus. The hub is an independent student project for our BSc CSIT community.'],
      ['Two views', 'Students join by semester. Teachers have their own sign-in and can publish assignments with PDFs and images.'],
      ['File storage', 'The upload system stores assignment files in MongoDB GridFS, with support for multiple attachments.']
    ]
  },
  {
    name: 'Resume Analyzer', id: 'resume', type: 'Career tool',
    description: 'Paste a résumé or upload a PDF, then add a job description to see matching skills, missing details and suggested edits.',
    stack: 'Next.js, unpdf, OpenRouter',
    repo: 'Resume-Analyzer',
    notes: [
      ['Review a draft', 'I built this for people who want specific feedback before they apply. It works with pasted text and PDFs that contain selectable text.'],
      ['Compare a role', 'Adding a job description brings out skill gaps and gives an estimated match score. Each suggested rewrite can be checked against the original.'],
      ['How it works', 'The server extracts the text in memory and sends it to a model through OpenRouter for a structured review.']
    ]
  }
];
