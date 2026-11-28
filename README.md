# Arena Karya 🎨

**Arena Karya** is a web-based platform developed to facilitate the organization and management of creative competitions and events.

Built with modern web technologies, the platform provides dedicated interfaces and functionality for different user roles, including administrators, organizers, judges, and participants.

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)
- Git

### 1. Clone Repository

```bash
git clone https://github.com/username/arena-karya.git
cd arena-karya
```

### 2. Install Dependencies

```bash
npm install
```

> **Note:** The `node_modules` directory is excluded from Git. Dependencies must be installed before running the application.

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory and configure the required environment variables.

Refer to the project's configuration or contact the project maintainers for the required credentials.

Do not commit sensitive credentials or API keys to the repository.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## ⚙️ Tech Stack

The project uses the following technologies and services:

- **Next.js** — React framework for building the web application.
- **React** — Component-based user interface library.
- **TypeScript** — Static typing for more maintainable code.
- **Tailwind CSS** — Utility-first CSS framework.
- **Supabase** — Backend services, authentication, and PostgreSQL database.
- **Brevo** — Email delivery service for account verification.
- **Midtrans** — Payment gateway integration (Sandbox environment).

## 👥 User Roles

Arena Karya supports multiple user roles with different responsibilities:

| Role | Description |
|---|---|
| Administrator | Manages platform operations and overall data. |
| Organizer | Manages competitions and event information. |
| Judge | Evaluates and scores participant submissions. |
| Participant | Registers and participates in competitions. |

## 📁 Project Structure

```text
arena-karya/
├── app/                # Application routes and pages
├── components/         # Reusable UI components
├── public/             # Static assets
├── lib/                # Utilities and service configurations
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
├── .env.local          # Local environment variables
├── package.json        # Dependencies and scripts
└── README.md
```

*The directory structure may vary depending on the current implementation.*

## 🛠️ Troubleshooting

### `next: not found`

This error usually indicates that project dependencies have not been installed.

Run:

```bash
npm install
```

### Dependency Installation Issues

If dependency installation fails or the existing `node_modules` directory becomes corrupted, try reinstalling dependencies:

```bash
rm -rf node_modules
npm install
```

On Windows PowerShell:

```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

## 📦 Production Build

To generate a production build:

```bash
npm run build
```

To run the production server:

```bash
npm run start
```

## 👨‍💻 Development Team
### Frontend Development
<table>
  <tr>
    <td align="center">
      <a href="https://github.com/hasenars">
        <img src="https://github.com/hasenars.png" width="100px;" alt="Hasna Ramadhani Salim"/>
        <br />
        <sub><b>Hasna Ramadhani Salim</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/Novianast">
        <img src="https://github.com/Novianast.png" width="100px;" alt="Novia Nastiti Aulianisa"/>
        <br />
        <sub><b>Novia Nastiti Aulianisa</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/halimaelfath">
        <img src="https://github.com/halimaelfath.png" width="100px;" alt="Siti Halimatun Nisak"/>
        <br />
        <sub><b>Siti Halimatun Nisak</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/labib-coder">
        <img src="https://github.com/labib-coder.png" width="100px;" alt="Muhammad Ihsanul Labib"/>
        <br />
        <sub><b>Muhammad Ihsanul Labib</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/zidnnnp27">
        <img src="https://github.com/zidnnnp27.png" width="100px;" alt="Zidane Putra Buana"/>
        <br />
        <sub><b>Zidane Putra Buana</b></sub>
      </a>
    </td>
  </tr>
</table>

### Backend Development
<table>
  <tr>
    <td align="center">
      <a href="https://github.com/yosanosora">
        <img src="https://github.com/yosanosora.png" width="100px;" alt="Yosan"/>
        <br />
        <sub><b>Yosan Sonjaya</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/Hans3381">
        <img src="https://github.com/Hans3381.png" width="100px;" alt="Raihan"/>
        <br />
        <sub><b>Raihan Ata Putra</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/auliaradz">
        <img src="https://github.com/auliaradz.png" width="100px;" alt="Aulia Radzaky Aria"/>
        <br />
        <sub><b>Aulia Radzaky Aria</b></sub>
      </a>
    </td>
  </tr>
</table>

### UI/UX Design
<table>
  <tr>
    <td align="center">
      <a href="https://github.com/AlifHakimGP">
        <img src="https://github.com/AlifHakimGP.png" width="100px;" alt="Alif Hakim Ghifari Pramudianto"/>
        <br />
        <sub><b>Alif Hakim Ghifari Pramudianto</b></sub>
      </a>
    </td>
  </tr>
</table>

## 📄 License

This project is developed for educational and project-based learning purposes.

---

**Arena Karya** — A Platform for Creative Competitions.
