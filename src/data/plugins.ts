export interface Plugin {
  name: string;
  screenshot: string;
  description: string;
  repo: string;
  imgPosition?: string;
  /** Which administrators the plugin's interface runs in. Omitted for plugins that have no UI. */
  ui?: string;
  /** Optional page on this site, for plugins that have one. */
  page?: string;
  /** Position on the homepage, 1 to 4. The homepage shows only the plugins that have one. */
  homepage?: number;
}

// Web Support first, because it is the web administrator itself; the rest alphabetical by name.
export const plugins: Plugin[] = [
  {
    name: 'Web Support',
    screenshot: '/images/webadmin/01-dashboard-light.png',
    description:
      'Installs the OIE web administrator into the engine\'s own web server, along with the APIs it uses for message serialization, JavaScript validation, and serving other plugins\' web interfaces. Administer OIE from any browser.',
    repo: 'https://github.com/gibson9583/oie-web-support-plugin',
    page: '/web-administrator/',
    homepage: 1,
  },
  {
    name: 'AI Assistant',
    screenshot: '/images/plugins/ai-assistant.webp',
    description:
      'Ask an AI model about your server from inside the Administrator: channels, messages, errors, scripts, code templates, and server status. Works with Claude, OpenAI, Mistral, or a local model behind an OpenAI-compatible API, and the changes it proposes run only after you approve them.',
    repo: 'https://github.com/matthydehoog/Claude-plugin-Eclipse-OIE',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'AWS SQS Source Connector',
    screenshot: '/images/plugins/sqs-source.png',
    description: 'Native AWS SQS queue polling as a source connector. Long polling with configurable wait, max messages, and visibility timeout; Default, Static, and STS authentication; SQS and FIFO metadata in the source map; and S3 event-notification handling.',
    repo: 'https://github.com/gibson9583/sqs-source-connector',
    ui: 'Runs in both the Swing and web administrators, from one install',
    imgPosition: 'top left',
  },
  {
    name: 'Cache Manager',
    screenshot: '/images/plugins/cache-manager.png',
    description: 'In-memory key-value lookups against external databases, with lazy loading, HikariCP pooling, and a dedicated admin UI and inspector.',
    repo: 'https://github.com/diridium-com/oie-cache-manager',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'Channel & Code Template History',
    screenshot: '/images/plugins/channel-history.jpg',
    description: 'Built-in version history for channels and code templates. Side-by-side diff viewer with word-level highlighting, right-click revert, and database-backed storage.',
    repo: 'https://github.com/diridium-com/simple-channel-history',
    ui: 'Runs in both the Swing and web administrators, from one install',
    homepage: 4,
  },
  {
    name: 'Community Store',
    screenshot: '/images/plugins/community-store.webp',
    description:
      'Find and install plugins, connectors, data types, channels, and code templates from the community catalog and GitHub releases. Every download is checked against its sha256, and extensions go in through the engine\'s own extension installer.',
    repo: 'https://github.com/gibson9583/oie-community-store',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'EDIFACT Data Type',
    screenshot: '/images/plugins/edifact-datatype.webp',
    description:
      'Reads UN/EDIFACT interchanges, including the Dutch MEDLAB dialect, into XML for filters and transformers, and writes them back unchanged. Fills in the sender, message type, and version for the message list, and names the common segments in the message tree.',
    repo: 'https://github.com/matthydehoog/edifact-datatype-Eclipse-OIE',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'Email Reader',
    screenshot: '/images/plugins/email-reader.webp',
    description:
      'A source connector that polls a POP3 or IMAP mailbox and hands each mail to the channel as a small XML document with the subject, sender, recipient, date, and plain-text body. SSL, the IMAP folder, unread only, and mark as read are set per channel.',
    repo: 'https://github.com/matthydehoog/email-connector-Eclipse-OIE',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'FHIR Data Type',
    screenshot: '/images/plugins/fhir-datatype.webp',
    description:
      'FHIR JSON or XML in, FHIR XML in the transformer, and JSON or XML out. Validates with HAPI FHIR against R4, R4B, or R5 and your own profiles and packages, rejects invalid messages or passes their issues on, and splits a Bundle into one message per entry.',
    repo: 'https://github.com/matthydehoog/fhir-datatype-Eclipse-OIE',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'GDT Data Type',
    screenshot: '/images/plugins/gdt-datatype.webp',
    description:
      'Reads GDT 2.1, the interface between practice systems and measuring devices such as ECGs and spirometers, into XML with the field names from the specification, and writes XML back with the line and set lengths calculated. Lenient with what real devices write, with a strict mode.',
    repo: 'https://github.com/matthydehoog/gdt-datatype-Eclipse-OIE',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'JavaScript Debugger',
    screenshot: '/images/plugins/js-debugger.webp',
    description:
      'Debug channel JavaScript from the web administrator. Pause a message at entry, a breakpoint, a debugger statement, or an exception, step through the deployed script, and inspect variables, message content, and maps, with watches and expression evaluation when enabled.',
    repo: 'https://github.com/gibson9583/oie-debugger',
  },
  {
    name: 'Log Viewer',
    screenshot: '/images/plugins/log-viewer.webp',
    description:
      'View, page through, search, and download the engine\'s mirth.log and its rotated archives from the Administrator, without OS access to the engine host. Search every file with plain text or Java regular expressions, with the matches highlighted.',
    repo: 'https://github.com/diridium-com/oie-log-viewer',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'Message Inspector',
    screenshot: '/images/plugins/message-inspector.webp',
    description:
      'Shows an HL7 v2 message as a tree of segments, fields, and components, with names and descriptions from the HL7 standard, coded-value table lookups, optionality, and required-field validation, for v2.1 through v2.9. Opens on its own page or from Inspect Message in the message browser.',
    repo: 'https://github.com/GetingeDHS/oie-message-inspector',
  },
  {
    name: 'OIDC Authentication',
    screenshot: '/images/plugins/oidc-auth.webp',
    description:
      'OpenID Connect single sign-on for the web administrator. Validates the provider\'s ID token and signs the user in as a named engine user, can create users on first sign-in, and assigns Role Based Access Control roles from provider claims.',
    repo: 'https://github.com/gibson9583/oie-oidc-auth',
  },
  {
    name: 'OIE Sentinel',
    screenshot: '/images/plugins/sentinel.png',
    description:
      'Monitoring and alerting for channel activity. Inactivity, low volume, anomaly, connection status, error rate, queue depth, and channel state monitors, scoped to a channel, group, or tag. Email, channel, SNS, and webhook delivery, with severity levels, storm control, escalation chains, and acknowledgement.',
    repo: 'https://github.com/gibson9583/oie-sentinel',
    homepage: 3,
  },
  {
    name: 'Python Toolkit',
    screenshot: '/images/plugins/python-toolkit.webp',
    description:
      'Python filter rules, transformer steps, Reader and Writer connectors, and reusable Python code templates, running in persistent CPython processes. Shared script environments hold extra packages, and the web administrator\'s editor validates, tests, and completes Python code.',
    repo: 'https://github.com/gibson9583/oie-python-toolkit',
  },
  {
    name: 'Role Based Access Control',
    screenshot: '/images/plugins/rbac.png',
    description: 'Dynamic roles with per-permission grants and channel-level restrictions, replacing the engine\'s default always-allow authorization controller. Works in both the desktop Administrator and the OIE Web Administrator, with denied operations always enforced server-side.',
    repo: 'https://github.com/diridium-com/role-based-access-control',
    ui: 'Runs in both the Swing and web administrators, from one install',
    homepage: 2,
  },
  {
    name: 'SMTP Receiver',
    screenshot: '/images/plugins/smtp-receiver.webp',
    description:
      'A source connector that runs an SMTP server in a channel. Mail arrives as plain text exactly as sent, or as JSON or XML with the subject, recipients, text, HTML, and attachments taken apart. Login, STARTTLS or implicit TLS, and a 250 reply only after the channel has accepted the mail.',
    repo: 'https://github.com/matthydehoog/smtp-receiver-connector-Eclipse-OIE',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'Source Code Search',
    screenshot: '/images/plugins/source-code-search.png',
    description: 'Grep across channel scripts, code templates, global scripts, and message templates, with regex, scoping, highlighted matches, and JSON/CSV export.',
    repo: 'https://github.com/diridium-com/oie-source-code-search',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'SSH Tunnel Manager',
    screenshot: '/images/plugins/ssh-tunnel-manager.webp',
    description:
      'Persistent SSH tunnels, local and reverse port forwards, run by the engine and managed from a Settings tab. Password or private-key login, host keys pinned once accepted, automatic reconnection, and a staged connection test that reports each step.',
    repo: 'https://github.com/diridium-com/oie-ssh-tunnel-manager',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'Thread Viewer',
    screenshot: '/images/plugins/thread-viewer.png',
    description:
      'Live JVM thread monitoring on the dashboard. Thread state, CPU time, and blocked and waited counts, with threads correlated back to the channel and connector running them. Deadlock detection, filtering by channel, category, or state, and jstack-compatible thread dump export.',
    repo: 'https://github.com/gibson9583/engine-thread-viewer',
    ui: 'Runs in both the Swing and web administrators, from one install',
  },
  {
    name: 'TLS Manager',
    screenshot: '/images/plugins/tls-manager.webp',
    description: 'Browser-based and in-Administrator certificate management for OIE. Inspect the Java trust store, add trusted certificates, and manage local key pairs, with search, validity dates, and fingerprints.',
    repo: 'https://github.com/NovaMap-Health/tls-manager-plugin',
    imgPosition: 'top left',
  },
  {
    name: 'TOTP MFA',
    screenshot: '/images/plugins/totp-mfa.webp',
    description:
      'Time-based one-time passwords for signing in to the web administrator. After the password, new users enroll an authenticator app and enrolled users enter a six-digit code. Administrators reset a lost or replaced device from a Settings panel.',
    repo: 'https://github.com/gibson9583/oie-totp-plugin',
  },
];
