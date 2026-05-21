// src/data/helpContent.tsx

import { HelpItem } from "@/lib/types";

export const VIEWER_HELP_ITEMS: HelpItem[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    content: (
      <div className="space-y-3">
        <p>Welcome to this interactive portfolio experience — designed to look and feel like a real operating system ❤︎</p>
        <ul className="space-y-2">
          <li>• <strong>Dock:</strong> Use the app dock at the left to launch apps like About, Projects, Skills, and more.</li>
          <li>• <strong>Show Apps:</strong> Click the grid icon in the dock to see every available app in one place.</li>
          <li>• <strong>TopBar:</strong> The bar at the top gives you quick access to system controls.</li>
          <li>• <strong>Windows:</strong> On desktop, apps open in draggable, resizable windows. Click any window to bring it to focus.</li>
          <li>• <strong>Mobile:</strong> On mobile devices, apps open in full-screen view. Use the bottom navigation bar and the activities button to switch between apps.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "available-apps",
    title: "Available Apps",
    content: (
      <div className="space-y-3">
        <p>Explore the portfolio through these dedicated apps:</p>
        <ul className="space-y-2">
          <li>• <strong>Home:</strong> The landing page with an overview of the portfolio owner.</li>
          <li>• <strong>About:</strong> Detailed background, education, and personal information.</li>
          <li>• <strong>Experience:</strong> Professional and academic experience timeline.</li>
          <li>• <strong>Projects:</strong> Showcase of projects with descriptions, tech stacks, and links.</li>
          <li>• <strong>Skills:</strong> Technical and professional skills organized by category.</li>
          <li>• <strong>Resume:</strong> View or download the portfolio owner's resume.</li>
          <li>• <strong>Certifications & Achievements:</strong> Certificates, awards, and notable accomplishments.</li>
          <li>• <strong>Contact:</strong> Send a message or find contact details and social links.</li>
          <li>• <strong>Rating & Feedback:</strong> Leave a star rating and written feedback for the portfolio owner.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "navigation-window-management",
    title: "Navigation & Window Management",
    content: (
      <div className="space-y-3">
        <p>Navigate like a real desktop environment:</p>
        <ul className="space-y-2">
          <li>• <strong>Activities:</strong> Click the "Activities" button (top-left on desktop, bottom bar on mobile) to see all open windows at a glance and switch between them.</li>
          <li>• <strong>Window Controls:</strong> Each window has minimize, maximize/restore, and close buttons in the title bar.</li>
          <li>• <strong>Drag & Resize:</strong> On desktop, drag the title bar to move windows and drag edges to resize them.</li>
          <li>• <strong>Focus:</strong> Click any window to bring it to the front.</li>
          <li>• <strong>Mobile Navigation:</strong> Use the bottom dock bar to switch between pinned apps, and the menu icon to access all apps.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "personalization",
    title: "Personalization & Themes",
    content: (
      <div className="space-y-3">
        <p>Make the experience your own:</p>
        <ul className="space-y-2">
          <li>• <strong>Themes:</strong> Switch between multiple visual themes from the TopBar or Settings → Appearance. Each theme changes colors, accents, and overall mood.</li>
          <li>• <strong>Wallpapers:</strong> Choose from a curated collection of high-quality wallpapers via the TopBar shortcut or Settings → Appearance.</li>
          <li>• <strong>Desktop Widgets:</strong> Enable or disable informational widgets on the desktop from Settings → Desktop Widgets.</li>
          <li>• <strong>Window Settings:</strong> Customize window behavior and animation preferences from Settings → Windows.</li>
          <li>• <strong>Notifications:</strong> Manage notification preferences from Settings → Notifications.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "chat-assistant",
    title: "Chat Assistant",
    content: (
      <div className="space-y-3">
        <p>A built-in chat agent is available to help you navigate:</p>
        <ul className="space-y-2">
          <li>• Ask it to open any app — for example, type "open projects" or "show skills" etc.</li>
          <li>• Ask using keywords like 'what is my experience', 'tell me about me', 'what are my skills', 'show my certifications', 'show my projects', 'show my resume', 'show my contact', 'about me', 'show my feedback', 'rate this portfolio', etc.</li>
          <li>• Type anything you remember related to the portfolio.</li>
          <li>• Ask questions about the portfolio owner's background, skills, or experience.</li>
          <li>• The assistant understands natural language and can guide you to the right section.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "settings-overview",
    title: "Settings Overview",
    content: (
      <div className="space-y-3">
        <p>The Settings app provides full control over your viewing experience:</p>
        <ul className="space-y-2">
          <li>• <strong>Appearance:</strong> Themes, wallpapers, and visual preferences.</li>
          <li>• <strong>Desktop Widgets:</strong> Toggle widgets displayed on the desktop.</li>
          <li>• <strong>Windows:</strong> Window animation and behavior settings.</li>
          <li>• <strong>Input Controls:</strong> Input behavior and interaction preferences.</li>
          <li>• <strong>Notifications:</strong> Control notification display and behavior.</li>
          <li>• <strong>System:</strong> View system information and version details.</li>
          <li>• <strong>Profile:</strong> View your profile details.</li>
          <li>• <strong>Feedback:</strong> Submit feedback directly from settings.</li>
          <li>• <strong>Help:</strong> Access this help guide at any time.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "document-viewer",
    title: "Document Viewer",
    content: (
      <div className="space-y-3">
        <p>The built-in Document Viewer allows you to view PDF documents directly within the portfolio:</p>
        <ul className="space-y-2">
          <li>• Resume PDFs and other documents open inside the viewer without leaving the environment.</li>
          <li>• Use the viewer controls to zoom, scroll, and navigate through pages.</li>
          <li>• Download options are available for saving documents locally.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    content: (
      <div className="space-y-3">
        <p>If something isn't working as expected:</p>
        <ul className="space-y-2">
          <li>• <strong>App not loading:</strong> Close the app window and reopen it from the dock or Show Apps panel.</li>
          <li>• <strong>Display issues:</strong> Try switching themes or refreshing the page. Some features may render differently across browsers.</li>
          <li>• <strong>Slow performance:</strong> Close unused app windows to free up resources. Performance depends on your device and browser.</li>
          <li>• <strong>Mobile layout:</strong> The interface is optimized for both mobile and desktop. Some features are desktop-only by design.</li>
          <li>• <strong>Contact the owner:</strong> If you experience persistent issues, use the Contact app to reach the portfolio owner directly.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "about-this-system",
    title: "About This System",
    content: (
      <div className="space-y-3">
        <p>This is a portfolio built as a fully interactive operating system experience.</p>
        <p>It features real window management, applications, theme engine, desktop widgets, a chat assistant, a complete settings suite and many more features — all running in your browser.</p>
        <p>Designed to showcase the owner's professional work in a unique and memorable format.</p>
        <p className="opacity-60 text-xs mt-2">Built with ᯓᡣ𐭩.</p>
      </div>
    ),
  },
];

export const ADMIN_HELP_ITEMS: HelpItem[] = [
  {
    id: "dashboard-overview",
    title: "Dashboard Overview",
    content: (
      <div className="space-y-3">
        <p>Welcome to your portfolio management dashboard. From here you can create, edit, and manage every aspect of your public portfolio.</p>
        <ul className="space-y-2">
          <li>• <strong>Dock Apps:</strong> Each dock app (About, Experience, Projects, Skills, Resume, Certifications, Contact, Profile, etc) opens its respective editor where you can add or modify content.</li>
          <li>• <strong>Show Apps:</strong> Click the grid icon in the dock to access all available apps including Widgets, Account, Resume AI, Resume Generator, and more.</li>
          <li>• <strong>Live Portfolio:</strong> Use the "Live Portfolio" button in the TopBar to preview exactly how your portfolio appears to visitors.</li>
          <li>• <strong>Copy Link:</strong> Use the "Copy Link" button in the TopBar to instantly copy your portfolio URL for sharing on LinkedIn, resumes, or anywhere else.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "managing-portfolio-content",
    title: "Managing Portfolio Content",
    content: (
      <div className="space-y-3">
        <p>Each section of your portfolio has a dedicated dashboard app for editing:</p>
        <ul className="space-y-2">
          <li>• <strong>About:</strong> Edit your headline, summary, education, and personal details that visitors see first.</li>
          <li>• <strong>Experience:</strong> Add, edit, or reorder professional and academic experience entries with dates, descriptions, and tags.</li>
          <li>• <strong>Projects:</strong> Manage your project showcase — add descriptions, tech stacks, links, and images for each project.</li>
          <li>• <strong>Skills:</strong> Organize your technical and professional skills by categories.</li>
          <li>• <strong>Resume:</strong> Upload and manage your resume file that visitors can view and download.</li>
          <li>• <strong>Certifications & Achievements:</strong> Add certificates, awards, and accomplishments with supporting details.</li>
          <li>• <strong>Contact:</strong> Configure your contact information, social media links, and how visitors can reach you.</li>
        </ul>
        <p className="opacity-70 text-xs">All changes are saved to the database when you commit them. Use character count indicators to stay within field limits.</p>
      </div>
    ),
  },
  {
    id: "profile-management",
    title: "Profile & Account Management",
    content: (
      <div className="space-y-3">
        <p>Manage your identity and account security:</p>
        <ul className="space-y-2">
          <li>• <strong>Profile App:</strong> Edit your display name, profile picture, bio, and other identity details that appear across the portfolio.</li>
          <li>• <strong>Account App:</strong> Manage your credentials, update your email, change your password, and configure account security settings.</li>
          <li>• <strong>Authentication:</strong> Your dashboard is secured with Google OAuth. Only authenticated users can access the admin panel.</li>
          <li>• <strong>Session Management:</strong> Use "Log Out" or "Shut Down" from the system controls to end your active session securely.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "resume-ai-generator",
    title: "Resume AI & Resume Generator",
    content: (
      <div className="space-y-3">
        <p>Powerful tools to help you create and tailor professional resumes:</p>
        <ul className="space-y-2">
          <li>• <strong>Resume AI:</strong> An AI-powered tool that helps you tailor your resume content. Provide job descriptions or preferences, and the AI suggests optimized content for your resume sections.</li>
          <li>• <strong>Resume Generator:</strong> Generate polished, professionally formatted PDF resumes directly from your portfolio data. The generator uses LaTeX templates for high-quality output.</li>
          <li>• <strong>Access:</strong> Both tools are available from the Show Apps panel or the desktop quick tools area.</li>
        </ul>
        <p className="opacity-70 text-xs">Resume AI uses your existing portfolio data to generate contextually relevant suggestions.</p>
      </div>
    ),
  },
  {
    id: "widgets-customization",
    title: "Desktop Widgets & Customization",
    content: (
      <div className="space-y-3">
        <p>Customize your dashboard workspace:</p>
        <ul className="space-y-2">
          <li>• <strong>Widgets App:</strong> Open the Widgets manager from Show Apps to enable or configure desktop widgets displayed on your dashboard.</li>
          <li>• <strong>Themes & Wallpapers:</strong> Change the look and feel from the TopBar shortcuts or Settings → Appearance.</li>
          <li>• <strong>Window Settings:</strong> Adjust window behavior and animations from Settings → Windows.</li>
          <li>• <strong>Desktop Settings:</strong> Configure desktop widget visibility and layout from Settings → Desktop Widgets.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "sharing-previewing",
    title: "Sharing & Previewing Your Portfolio",
    content: (
      <div className="space-y-3">
        <p>See and share your portfolio with the world:</p>
        <ul className="space-y-2">
          <li>• <strong>Live Portfolio:</strong> Click the "Live Portfolio" button in the TopBar to open your public portfolio in a new tab and see exactly what visitors experience.</li>
          <li>• <strong>Copy Link:</strong> Click "Copy Link" in the TopBar to copy your unique portfolio URL to the clipboard — ready to paste into LinkedIn, your resume, emails, or any sharing platform.</li>
          <li>• <strong>Feedback:</strong> Visit Rating & Feedback in the Show Apps panel to see ratings and feedback left by your portfolio visitors.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "settings-admin",
    title: "Settings & System",
    content: (
      <div className="space-y-3">
        <p>The Settings app gives you full control over the dashboard environment:</p>
        <ul className="space-y-2">
          <li>• <strong>Appearance:</strong> Themes, wallpapers, and visual preferences.</li>
          <li>• <strong>Desktop Widgets:</strong> Toggle and configure desktop widgets.</li>
          <li>• <strong>Windows:</strong> Window animation and behavior settings.</li>
          <li>• <strong>Input Controls:</strong> Input behavior and interaction preferences.</li>
          <li>• <strong>Notifications:</strong> Configure notification display and behavior.</li>
          <li>• <strong>System:</strong> View system information, version details, and diagnostics.</li>
          <li>• <strong>Profile:</strong> Quick access to your profile details.</li>
          <li>• <strong>Feedback:</strong> View and manage visitor feedback.</li>
          <li>• <strong>Help:</strong> Access this help guide at any time.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "tips-best-practices",
    title: "Tips & Best Practices",
    content: (
      <div className="space-y-3">
        <p>Get the most out of your portfolio dashboard:</p>
        <ul className="space-y-2">
          <li>• <strong>Character Limits:</strong> Watch the character count indicators on input fields to ensure your content stays within system limits.</li>
          <li>• <strong>Tag Inputs:</strong> Press <strong>Enter</strong> in tag input fields to quickly add items like skills or technologies.</li>
          <li>• <strong>Preview Often:</strong> Use the "Live Portfolio" button regularly to check how your changes appear to visitors.</li>
          <li>• <strong>Activities View:</strong> Use the Activities button to quickly see and switch between all open editor windows.</li>
          <li>• <strong>Guided Tour:</strong> If available, use the spotlight tour for a guided walkthrough of all dashboard features.</li>
          <li>• <strong>Chat Assistant:</strong> The built-in chat agent can help you navigate to any app — just type what you're looking for.</li>
          <li>• <strong>Keep Content Updated:</strong> Regularly update your experience, projects, and skills to keep your portfolio fresh and relevant.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "about-this-system",
    title: "About This System",
    content: (
      <div className="space-y-3">
        <p>This is a portfolio built as a fully interactive operating system experience.</p>
        <p>It features real window management, applications, theme engine, desktop widgets, a chat assistant, a complete settings suite and many more features — all running in your browser.</p>
        <p>Designed to showcase the owner's professional work in a unique and memorable format.</p>
        <p className="opacity-60 text-xs mt-2">Built with ᯓᡣ𐭩.</p>
      </div>
    ),
  },
];
