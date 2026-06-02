import ExperienceApp from "@/components/apps/ExperienceApp";
import { SystemTheme } from "@/lib/themes";

export const TOOLTIP = {
    // Mouse tooltips

    ACTIVITIES: "Activities",
    ACTS_CLOSE_ALL_WINS: "Close All Windows",
    CLOSE_ACT_WIN: "Close Window",

    DATE_TIME: "Date & Time",
    NOTIFICATIONS: "Notifications",

    SOUND_MUTE: "Mute",
    SOUND_UNMUTE: "Sound On",

    BATTERY_STATUS: "Battery Status",
    BATTERY_CHARGING: "Battery (Charging)",
    LOW_BATTERY: "Low Battery",
    CHARGE_BATTERY: "Plug In",

    THEMES: "Themes",
    WALLPAPER: "Wallpapers",
    THEME_ITEM: (title: string) => title,

    CHAT: "Chat Support",

    CLOSE_POP_UP: "Close window",

    TODAY: "Today",
    NOTIF_OPEN: "Read",
    NOTIF_DISMISS: "Later",

    WINDOW_TITLE: "Title",
    MINIMIZE: "Minimize ( Shift + M )",
    MAXIMIZE: "Maximize ( Shift + ↑ )",
    RESTORE_DOWN: "Restore down ( Shift + ↓ )",
    CLOSE: "Close window ( Shift + W )",

    SYSTEM_CONTROLS: "System Controls",
    SETTINGS: "Open settings",
    POWER: "Power off",

    WIFI_ON: "Wi-Fi on",
    WIFI_OFF: "Wi-Fi off",

    BLUETOOTH_ON: "Bluetooth on",
    BLUETOOTH_OFF: "Bluetooth off",

    AIRPLANE_MODE_ON: "Airplane mode",

    CUR_BG: "In use",
    NOT_CUR_BG: "Click to apply",

    TEMP_DIS: "Currently not available",


    MY_PROFILE: "It's me",

    CURR_POS: "Current Position ( click for more details )",
    
    ADMIN_TEMPLATES_APPLY: "Set this template as your public portfolio view",
    ADMIN_TEMPLATES_PREVIEW: "Preview how this template looks with your data",
    ADMIN_TEMPLATES_ACTIVE: "This is your currently active portfolio template",
    
    MORE_DETAILS: "Click for more details",

    BACK: "Go back",
    WHY_CHOOSE: "Learn why you should choose this portfolio",
    WHY_CHOOSE_BACK: "Go back to login screen",
    OPEN_DOCUMENT: "Select a PDF file to view it here",

    LIVE_PROJECT: "View live project",
    SOURCE_CODE: "View project source code",
    VIEW_DOCUMENT: "View project document",

    NEXT_IMAGE: "Next image ( Right Arrow )",
    PREV_IMAGE: "Previous image ( Left Arrow )",
    CLOSE_IMAGE: "Close image viewer ( Esc )",
    CLICK_IMAGE: "Click to view image",

    NOTIFY_DISMISS: "Click to dismiss",
    CLEAR_NOTIFY: "Clear notifications",
    OPEN_QUOTE: "Open Quote",
    DESKTOP_APP_SHARE: "Share portfolio",

    // Dock / element tooltips

    DOCK_ITEM: (title: string) => title,
    EXPERIENCE_TIMELINE: (title: string) => title,
    PROJECT_NAME: (title: string) => title,

    DURATION_DETAILS: (details: string) => details,
    WIDGET_EDIT: "Edit widget content",
    WIDGET_LAST_UPDATED: "The last update made to the portfolio by the portfolio owner",

    RESUME_LAST_UPDATED: "The last saved date of the resume",

} as const;

export const THEME_TOOLTIP: Record<SystemTheme, string> = {
    light: "Day mode",
    dark: "Night mode",

    Peach: "Soft and warm",
    Mint: "Cooling green",
    Lavender: "Soft purple calm",
    softBlue: "Silent sky",

    blue: "Deep focus",
    rose: "Elegant tones",
    sunset: "Warm gradients",
    emerald: "Rich greens",
    amber: "Golden highlights",
    purple: "Creative mood",

    cyber: "Neon terminal",
    matrix: "Hacker style",
};

export type TooltipPayload = {
    title?: string;
    previewWindowId?: string;
};

export const ADMIN_TOOLTIP = {
    OPEN_LIVE_PORTFOLIO: "Open your live portfolio",
    OPEN_ACCOUNT: "Open account settings",


    // About Admin App
    ADMIN_ABOUT_NAME: "Enter your full name",
    ADMIN_ABOUT_ROLE: "Enter your current role or job title",
    ADMIN_ABOUT_IMAGE: "Provide a URL for your profile picture",
    ADMIN_ABOUT_BIO: "Write a short one-line biography",
    ADMIN_ABOUT_LOCATION: "Enter your current city and country",
    ADMIN_ABOUT_AVAILABILITY: "E.g., Open to opportunities, Currently employed",
    ADMIN_ABOUT_EXPERIENCE: "E.g., 5+ years of experience",
    ADMIN_ABOUT_ABOUT_ME: "Write a detailed description of yourself",
    ADMIN_ABOUT_ADD_PRINCIPLE: "Add a new principle or core value",
    ADMIN_ABOUT_REMOVE_PRINCIPLE: "Remove this principle",
    ADMIN_ABOUT_PRINCIPLE_TITLE: "Title of your principle",
    ADMIN_ABOUT_PRINCIPLE_DESC: "Description of your principle",
    ADMIN_ABOUT_SAVE: "Save all changes to your about section",

    // Project Admin App
    ADMIN_PROJ_ADD: "Add a new project to your portfolio",
    ADMIN_PROJ_CLOSE_FORM: "Close the project form without saving",
    ADMIN_PROJ_RESEARCH_TOGGLE: "Toggle if this is a research or academic project",
    ADMIN_PROJ_NAME: "Enter the name of your project",
    ADMIN_PROJ_TYPE: "Select or enter the type of project",
    ADMIN_PROJ_STATUS: "Select or enter the current status",
    ADMIN_PROJ_YEAR: "Enter the year or duration of the project",
    ADMIN_PROJ_OVERVIEW: "Provide a detailed overview of the project",
    ADMIN_PROJ_TECH: "Add technologies used in this project",
    ADMIN_PROJ_SOURCE: "Provide a link to the project's source code (e.g., GitHub)",
    ADMIN_PROJ_LIVE: "Provide a link to the live project or demo",
    ADMIN_PROJ_PDF: "Provide a link to a project document or PDF",
    ADMIN_PROJ_VIDEO: "Provide a link to a demo video for the project",
    ADMIN_PROJ_SCREENSHOT: "Add URLs for project screenshots",
    ADMIN_PROJ_SAVE: "Save this project to your portfolio",
    ADMIN_PROJ_EDIT: "Edit this project's details",
    ADMIN_PROJ_DELETE: "Remove this project from your portfolio",

    // Experience Admin App
    ADMIN_EXP_ADD: "Add a new experience or education entry",
    ADMIN_EXP_CLOSE_FORM: "Close the experience form",
    ADMIN_EXP_COMPANY: "Enter the name of the company or organization",
    ADMIN_EXP_ROLE: "Enter your role or job title",
    ADMIN_EXP_DURATION_START_MONTH: "Start month",
    ADMIN_EXP_DURATION_START_YEAR: "Start year",
    ADMIN_EXP_DURATION_END_MONTH: "End month",
    ADMIN_EXP_DURATION_END_YEAR: "End year",
    ADMIN_EXP_CURRENT: "Check if this is your current position",
    ADMIN_EXP_RESPONSIBILITY: "Add a responsibility or task performed",
    ADMIN_EXP_ACHIEVEMENT: "Add an achievement or milestone reached",
    ADMIN_EXP_SKILL: "Add a skill or technology used in this role",
    ADMIN_EXP_LEVEL: "Select the level of education",
    ADMIN_EXP_LEVEL_CUSTOM: "Enter a custom education level",
    ADMIN_EXP_INSTITUTION: "Enter the name of the institution",
    ADMIN_EXP_LOCATION: "Enter the location of the position or institution",
    ADMIN_EXP_DEGREE: "Enter the degree or program name",
    ADMIN_EXP_ACADEMIC_DURATION: "Enter the academic duration (e.g., 2019 – 2023)",
    ADMIN_EXP_SCORE_LABEL: "Select the type of score (e.g., CGPA)",
    ADMIN_EXP_SCORE_LABEL_CUSTOM: "Enter a custom score label",
    ADMIN_EXP_SCORE_VALUE: "Enter your score or grade",
    ADMIN_EXP_SAVE: "Save this experience or education entry",
    ADMIN_EXP_EDIT: "Edit this entry's details",
    ADMIN_EXP_DELETE: "Permanently delete this entry",

    // Skills Admin App
    ADMIN_SKILLS_ADD: "Add a new skill to your technical stack",
    ADMIN_SKILLS_CLOSE_FORM: "Close the skill definition form",
    ADMIN_SKILLS_NAME: "Enter the name of the skill (e.g., React)",
    ADMIN_SKILLS_DOMAIN: "Select the domain to which this skill belongs",
    ADMIN_SKILLS_DOMAIN_CUSTOM: "Enter a custom domain or group",
    ADMIN_SKILLS_LEVEL: "Select your mastery level for this skill",
    ADMIN_SKILLS_META_DIV: "Select the Meta Skill tag to add a description accordingly",
    ADMIN_SKILLS_META_DESC: "Describe your proficiency in this meta skill",
    ADMIN_SKILLS_SAVE: "Save this skill to your profile",
    ADMIN_SKILLS_EDIT: "Update this skill's details",
    ADMIN_SKILLS_DELETE: "Remove this skill from your profile",

    // Common / Utility
    ADMIN_COMMON_EXPAND: "Show more details",
    ADMIN_COMMON_COLLAPSE: "Hide details",
    ADMIN_COMMON_CANCEL: "Discard changes and close",
    ADMIN_COMMON_ADD: "Add item",
    ADMIN_COMMON_REMOVE: "Remove this item",
    ADMIN_COMMON_DELETE: "Delete this entry",
    ADMIN_COMMON_HELP: (val: string) => val,

    ADMIN_EXP_TAB_PROFESSIONAL: "View professional experience",
    ADMIN_EXP_TAB_ACADEMIC: "View academic history",

    // Certifications & Achievements Admin App
    ADMIN_CERTS_ADD: "Add a certification or achievement entry",
    ADMIN_CERTS_CLOSE_FORM: "Close the form without saving",
    ADMIN_CERTS_TYPE: "Choose whether this entry is a certification or an achievement",
    ADMIN_CERTS_TITLE: "Enter the certificate, award, or achievement title",
    ADMIN_CERTS_ISSUER: "Enter the issuing organization, institution, or awarding body",
    ADMIN_CERTS_DATE: "Enter the date, year, or timeline label shown publicly",
    ADMIN_CERTS_DESCRIPTION: "Add optional context, highlights, or details for this entry",
    ADMIN_CERTS_REFERENCE: "Add an optional verification, credential, or related URL",
    ADMIN_CERTS_IMAGE: "Add an optional public image URL for the certificate or achievement",
    ADMIN_CERTS_SAVE: "Save this certification or achievement entry",
    ADMIN_CERTS_EDIT: "Edit this certification or achievement entry",
    ADMIN_CERTS_DELETE: "Delete this certification or achievement entry",

    // Contact Admin App
    ADMIN_CONTACT_SAVE: "Save all contact settings",
    ADMIN_CONTACT_EMAIL: "Your primary contact email address",
    ADMIN_CONTACT_ADD_PROFESSIONAL: "Add a new professional link",
    ADMIN_CONTACT_ADD_SOCIAL: "Add a new social link",
    ADMIN_CONTACT_LINK_LABEL: "Name of the platform or service",
    ADMIN_CONTACT_LINK_URL: "Full URL to your profile or page",
    ADMIN_CONTACT_REMOVE_LINK: "Remove this contact link",

    // Resume Admin App
    ADMIN_RESUME_SAVE: "Save changes to your resume settings",
    ADMIN_RESUME_URL: "The public URL to your resume PDF",
    ADMIN_RESUME_UPDATE_DATE: "The date shown as the last update time",
    ADMIN_RESUME_UPLOAD: "Upload a new resume PDF file",
    ADMIN_RESUME_DELETE: "Remove current resume URL",
    ADMIN_RESUME_GEN_OPEN: "Open the dynamic resume generator app",

    // Profile Admin App
    ADMIN_PROFILE_SAVE: "Save your OS profile settings",
    ADMIN_PROFILE_NAME: "Your display name within the OS",
    ADMIN_PROFILE_OS_NAME: "The name of your operating system instance",
    ADMIN_PROFILE_ACCOUNT_TYPE: "Your system account level (e.g., Administrator)",
    ADMIN_PROFILE_ROLE_TITLE: "Your technical or organizational role",
    ADMIN_PROFILE_ACCESS: "Your system access levels",
    ADMIN_PROFILE_ROLE_DESC: "A brief description of your role",
    ADMIN_PROFILE_LOCATION: "Your current physical location",
    ADMIN_PROFILE_AVAILABILITY: "Your current work or system status",

    ADMIN_ACCOUNT_SAVE_USERNAME: "Save your new username and update your portfolio URL",
    ADMIN_ACCOUNT_CANCEL_USERNAME: "Discard changes and keep your current username",
    ADMIN_ACCOUNT_CHANGE_USERNAME_BTN: "Start the process to change your username",
    ADMIN_ACCOUNT_LOGOUT: "Sign out of your account",
    ADMIN_ACCOUNT_LOGOUT_ALL: "Sign out of all devices",
    ADMIN_ACCOUNT_UPDATE_PASSWORD: "Update your account password",
    ADMIN_ACCOUNT_SET_PASSWORD: "You didn't set your password yet, set a secure password for your account",
    COPY_PORTFOLIO_LINK: "Copy your portfolio link",
    SHARE_PORTFOLIO: "Share your portfolio",
    FULL_SCREEN: "Enter full screen mode",
    EXIT_FULL_SCREEN: "Exit full screen mode",

    ADMIN_WIDGETS_SAVE: "Save desktop widget configurations",
    ADMIN_WIDGETS_TAB_STATUS: "Configure the top-right status widget",
    ADMIN_WIDGETS_TAB_ROTATING: "Configure the bottom-left rotating widget",
    ADMIN_WIDGETS_ADD_CUSTOM: "Add a custom entry to the widget",

    ADMIN_ACCOUNT_VERIFY_EMAIL: "Verify your email address via OTP",

    // Auth tooltips
    AUTH_LOGIN_IDENTIFIER: "Use your email address or username to sign in",
    AUTH_LOGIN_PASSWORD: "Enter the password linked to this account",
    SHOW_PASSWORD: "Show password",
    HIDE_PASSWORD: "Hide password",
    FORGOT_PASSWORD: "Reset your password if you forgot it",
    AUTH_OTP_EMAIL: "Enter the email address that should receive your one-time login code",
    AUTH_OTP_CODE: "Enter the 6-digit code sent to your email",
    SEND_LOGIN_OTP: "Send or resend a one-time login code to the email above",
    CREATE_ACCOUNT: "Create a new account",
    AUTH_REG_USERNAME: "Choose a unique username for your account",
    AUTH_REG_EMAIL: "Provide an active email address for verification",
    AUTH_REG_PASSWORD: "Create a strong password for your new account",
    AUTH_BACK_LOGIN: "Go back to the sign in page",
    AUTH_RESET_EMAIL: "Use your account email where the reset code should be delivered",
    SEND_RESET_CODE: "Send a password reset code to the email entered above",
    AUTH_RESET_OTP: "Enter the 6-digit password reset code from your email",
    AUTH_RESET_NEW_PASSWORD: "Choose a new password for future sign-ins",
    AUTH_RESET_CONFIRM_PASSWORD: "Re-enter the new password to confirm it",
    SHOW_RESET_PASSWORD: "Show new password",
    HIDE_RESET_PASSWORD: "Hide new password",
    SHOW_RESET_CONFIRM: "Show password confirmation",
    HIDE_RESET_CONFIRM: "Hide password confirmation",
    RESET_PASSWORD: "Verify the reset code and save your new password.",

    OAUTH_GITHUB: "Sign in with GitHub",
    OAUTH_GOOGLE: "Sign in with Google",
    // Resume AI Admin App
    ADMIN_RESUME_AI_TITLE_INFO: "Resume AI analyzes your PDF/DOCX resume and automatically fills your portfolio in one click",
    ADMIN_RESUME_AI_NAME: "Your display name across the portfolio",
    ADMIN_RESUME_AI_HEADLINE: "A short role label shown in profile and about sections",
    ADMIN_RESUME_AI_EMAIL: "Primary email for contact and profile cards",
    ADMIN_RESUME_AI_LOCATION: "City or region displayed on your portfolio",
    ADMIN_RESUME_AI_EXP_YEARS: "Optional summary text like 2+ years or Fresher",
    ADMIN_RESUME_AI_BIO: "A concise intro used in your About section",
    ADMIN_RESUME_AI_ABOUT: "Detailed description of yourself for the about section",
    ADMIN_RESUME_AI_EXP_ROLE: "Job title from this experience entry",
    ADMIN_RESUME_AI_EXP_COMPANY: "Organization or employer name",
    ADMIN_RESUME_AI_EXP_DURATION: "Visible text for this employment timeline",
    ADMIN_RESUME_AI_EXP_LOCATION: "Office location, city, or remote",
    ADMIN_RESUME_AI_EDU_DEGREE: "Program or qualification name",
    ADMIN_RESUME_AI_EDU_INSTITUTE: "School, college, or university name",
    ADMIN_RESUME_AI_EDU_LEVEL: "Broad category used by the portfolio education cards",
    ADMIN_RESUME_AI_EDU_DURATION: "Visible education timeline text",
    ADMIN_RESUME_AI_EDU_SCORE_LABEL: "Type of academic score shown with the value",
    ADMIN_RESUME_AI_EDU_SCORE_VALUE: "Numeric value or percentage for the selected score type",
    ADMIN_RESUME_AI_PROJ_NAME: "Project title shown in portfolio cards",
    ADMIN_RESUME_AI_PROJ_TYPE: "Project category such as Personal, Academic, or Freelance",
    ADMIN_RESUME_AI_PROJ_STATUS: "Current progress state for the project",
    ADMIN_RESUME_AI_PROJ_YEAR: "Single year shown on the portfolio card",
    ADMIN_RESUME_AI_PROJ_OVERVIEW: "Short description of what the project does and why it matters",
    ADMIN_RESUME_AI_PROJ_LIVE: "Link to your production project or demo",
    ADMIN_RESUME_AI_PROJ_SOURCE: "Link to your project's repository",
    ADMIN_RESUME_AI_CERT_TYPE: "Choose whether the parsed entry is a certification or achievement",
    ADMIN_RESUME_AI_CERT_TITLE: "Public title for this certification or achievement",
    ADMIN_RESUME_AI_CERT_ISSUER: "Issuer, organizer, or awarding body",
    ADMIN_RESUME_AI_CERT_DATE: "Visible issue date or year label",
    ADMIN_RESUME_AI_CERT_DESCRIPTION: "Optional extra context saved into the certifications app",
    ADMIN_RESUME_AI_CERT_REFERENCE: "Optional verification or related URL",
    ADMIN_RESUME_AI_CERT_IMAGE: "Optional image URL saved into the certifications app",
    ADMIN_RESUME_AI_LINKEDIN: "Public LinkedIn profile URL",
    ADMIN_RESUME_AI_GITHUB: "Public GitHub profile URL",
    ADMIN_RESUME_AI_WEBSITE: "Primary portfolio or personal site URL",
    ADMIN_RESUME_AI_SAVE_ALL: "Confirm and save all extracted information to your portfolio",
    ADMIN_RESUME_AI_REUPLOAD: "Discard current data and upload a different resume",
    ADMIN_RESUME_AI_PREVIEW: "Preview extracted data (edit before saving)",

    // Desktop Apps
    DESKTOP_APP_ABOUT: "Learn more about this portfolio and its use",
    DESKTOP_APP_RESUME_AI: "Build your portfolio instantly using AI",

    // Modal CTAs
    MODAL_CTA_PREVIEW: "Open your public portfolio in a new tab",
    MODAL_CTA_CREATE: "Sign up and build your own professional portfolio",
    MODAL_CTA_GET_STARTED: "Start creating your unique profile",

    SAVE_APPEARANCE: "Save your appearance settings",

    TAKE_TOUR: "Take a tour of the OS",
    NEED_TO_UPLOAD_A_FILE: "Need help to upload a file URL? Click here",
    
    RESUME_GEN_START: "Start compiling your resume PDF",
    RESUME_GEN_DOWNLOAD: "Download your generated resume",
    RESUME_GEN_SOURCE_CODE: "Download your generated resume source code for further customization",
    RESUME_GEN_AGAIN: "Generate another resume",
    DESKTOP_APP_RESUME_GENERATOR: "Generate your resume",
    RESUME_GEN_OVERLEAF: "Open the above downloaded LaTeX source code in Overleaf editor to edit your resume",
} as const;


export type TooltipKey = keyof typeof TOOLTIP | keyof typeof ADMIN_TOOLTIP;
